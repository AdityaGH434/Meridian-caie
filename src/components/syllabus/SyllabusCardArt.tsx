import type { ReactNode } from 'react';
import type { SyllabusTopic } from '../../types/caie';

export type CardArtCategory =
  | 'chem-physical'
  | 'chem-inorganic'
  | 'chem-organic'
  | 'phys-mechanics'
  | 'phys-waves'
  | 'phys-electricity'
  | 'phys-modern'
  | 'econ-micro'
  | 'econ-macro'
  | 'maths-pure'
  | 'maths-stats'
  | 'maths-mechanics';

function getCategoryForTopic(topic: SyllabusTopic): CardArtCategory {
  if (topic.subject === '9701') {
    const n = parseInt(topic.code, 10);
    if ((n >= 9 && n <= 12) || n === 27 || n === 28) return 'chem-inorganic';
    if ((n >= 13 && n <= 22) || (n >= 29 && n <= 37)) return 'chem-organic';
    return 'chem-physical';
  }
  if (topic.subject === '9702') {
    const n = parseInt(topic.code, 10);
    if (n === 7 || n === 8 || n === 17) return 'phys-waves';
    if (n === 9 || n === 10 || n === 18 || n === 19 || n === 20 || n === 21) return 'phys-electricity';
    if (n === 11 || n === 22 || n === 23 || n === 24 || n === 25) return 'phys-modern';
    return 'phys-mechanics';
  }
  if (topic.subject === '9708') {
    const n = parseInt(topic.code, 10);
    if (n === 4 || n === 5 || n === 6 || n === 9 || n === 10 || n === 11) return 'econ-macro';
    return 'econ-micro';
  }
  // 9709 Mathematics
  if (topic.code.startsWith('4.')) return 'maths-mechanics';
  if (topic.code.startsWith('5.') || topic.code.startsWith('6.')) return 'maths-stats';
  return 'maths-pure';
}

const SPECIFIC_ART_IDS = new Set<string>([
  // 9701 Chemistry targeted variations
  '9701-1',
  '9701-3',
  '9701-4',
  '9701-5',
  '9701-6',
  '9701-7',
  '9701-8',
  '9701-9',
  '9701-13',
  '9701-14',
  '9701-17',
  '9701-22',
  '9701-23',
  '9701-28',
  '9701-30',
  '9701-37',
  // 9702 Physics targeted variations
  '9702-1',
  '9702-2',
  '9702-3',
  '9702-4',
  '9702-5',
  '9702-6',
  '9702-7',
  '9702-8',
  '9702-9',
  '9702-10',
  '9702-11',
  '9702-12',
  '9702-13',
  '9702-14',
  '9702-15',
  '9702-16',
  '9702-17',
  '9702-18',
  '9702-19',
  '9702-20',
  '9702-21',
  '9702-22',
  '9702-23',
  '9702-24',
  '9702-25',
  // 9708 Economics targeted variations
  '9708-1',
  '9708-2',
  '9708-3',
  '9708-4',
  '9708-5',
  '9708-6',
  '9708-7',
  '9708-8',
  '9708-9',
  '9708-10',
  '9708-11',
  // 9709 Mathematics targeted variations
  '9709-1.1',
  '9709-1.2',
  '9709-1.3',
  '9709-1.4',
  '9709-1.5',
  '9709-1.6',
  '9709-1.7',
  '9709-1.8',
  '9709-3.2',
  '9709-3.7',
  '9709-3.9',
  '9709-4.1',
  '9709-4.2',
  '9709-5.1',
  '9709-5.5',
  '9709-6.1',
  '9709-6.5',
]);

export function usesCategoryFallback(topicId: string): boolean {
  return !SPECIFIC_ART_IDS.has(topicId);
}

const STROKE_BASE = 'stroke-[#1D1D1F]/70 dark:stroke-[#F5F5F7]/70';
const STROKE_MUTED = 'stroke-[#1D1D1F]/22 dark:stroke-[#F5F5F7]/20';
const STROKE_BLUE = 'stroke-[#0071E3] dark:stroke-[#0A84FF]';
const STROKE_PURPLE = 'stroke-[#8944AB] dark:stroke-[#BF5AF2]';
const STROKE_GREEN = 'stroke-[#248A3D] dark:stroke-[#30D158]';
const STROKE_AMBER = 'stroke-[#B26A00] dark:stroke-[#FFD60A]';
const FILL_BLUE = 'fill-[#0071E3]/15 dark:fill-[#0A84FF]/22';
const FILL_PURPLE = 'fill-[#8944AB]/14 dark:fill-[#BF5AF2]/20';
const FILL_GREEN = 'fill-[#248A3D]/14 dark:fill-[#30D158]/20';
const DOT_BLUE = 'fill-[#0071E3] dark:fill-[#0A84FF]';
const DOT_PURPLE = 'fill-[#8944AB] dark:fill-[#BF5AF2]';
const DOT_GREEN = 'fill-[#248A3D] dark:fill-[#30D158]';
const DOT_AMBER = 'fill-[#B26A00] dark:fill-[#FFD60A]';
const TXT = 'fill-[#1D1D1F]/65 dark:fill-[#F5F5F7]/65';

function GridBackdrop() {
  return (
    <g className="stroke-black/[0.045] dark:stroke-white/[0.05]" strokeWidth="1">
      <line x1="20" y1="24" x2="220" y2="24" />
      <line x1="20" y1="56" x2="220" y2="56" />
      <line x1="20" y1="88" x2="220" y2="88" />
      <line x1="60" y1="12" x2="60" y2="104" />
      <line x1="120" y1="12" x2="120" y2="104" />
      <line x1="180" y1="12" x2="180" y2="104" />
    </g>
  );
}

function Axes({ ox = 44, oy = 92, x2 = 204, y1 = 18 }: { ox?: number; oy?: number; x2?: number; y1?: number }) {
  return (
    <g className={STROKE_BASE} strokeWidth="1.3" strokeLinecap="round">
      <line x1={ox} y1={oy} x2={x2} y2={oy} />
      <line x1={ox} y1={oy} x2={ox} y2={y1} />
    </g>
  );
}

function renderSpecificArt(id: string, accentStroke: string, accentFill: string, accentDot: string): ReactNode | null {
  switch (id) {
    // ── 9701 Chemistry ──────────────────────────────────────────────────────
    case '9701-1':
      return (
        <>
          <circle cx="120" cy="56" r="34" fill="none" className={STROKE_MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
          <ellipse cx="120" cy="56" rx="46" ry="15" transform="rotate(-24 120 56)" fill="none" className={accentStroke} strokeWidth="1.6" />
          <ellipse cx="120" cy="56" rx="46" ry="15" transform="rotate(24 120 56)" fill="none" className={STROKE_BASE} strokeWidth="1.2" opacity="0.6" />
          <circle cx="120" cy="56" r="7" className={accentDot} />
          <circle cx="160" cy="39" r="3.2" className={DOT_GREEN} />
          <circle cx="84" cy="40" r="3.2" className={DOT_AMBER} />
        </>
      );
    case '9701-3':
      return (
        <>
          <circle cx="90" cy="56" r="22" className={accentFill} />
          <circle cx="90" cy="56" r="22" fill="none" className={accentStroke} strokeWidth="1.8" />
          <circle cx="150" cy="56" r="22" className={FILL_GREEN} />
          <circle cx="150" cy="56" r="22" fill="none" className={STROKE_GREEN} strokeWidth="1.8" />
          <line x1="112" y1="51" x2="128" y2="51" className={STROKE_BASE} strokeWidth="2" />
          <line x1="112" y1="61" x2="128" y2="61" className={STROKE_BASE} strokeWidth="2" />
          <circle cx="120" cy="56" r="3" className={accentDot} />
        </>
      );
    case '9701-4':
      return (
        <>
          <rect x="44" y="28" width="44" height="56" rx="6" fill="none" className={STROKE_MUTED} strokeWidth="1.2" />
          {[56, 66, 76].map((x) => [44, 56, 68].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" className={accentDot} />))}
          <rect x="98" y="28" width="44" height="56" rx="6" fill="none" className={STROKE_MUTED} strokeWidth="1.2" />
          {[[110, 56], [122, 62], [116, 72], [131, 70], [128, 52], [108, 69]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" className={DOT_GREEN} />)}
          <rect x="152" y="28" width="44" height="56" rx="6" fill="none" className={STROKE_MUTED} strokeWidth="1.2" />
          {[[164, 42], [183, 49], [170, 68], [186, 74]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" className={DOT_AMBER} />)}
        </>
      );
    case '9701-5':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={18} />
          <path d="M58,48 L92,48 C108,48 112,24 128,24 C144,24 148,74 166,74 L192,74" fill="none" className={accentStroke} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="92" y1="48" x2="166" y2="48" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.1" />
          <text x="172" y="65" className={`${TXT} text-[9px] font-mono`}>ΔH</text>
          <text x="128" y="18" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>Eₐ</text>
        </>
      );
    case '9701-6':
      return (
        <>
          <rect x="52" y="40" width="46" height="52" rx="4" className={accentFill} />
          <rect x="52" y="40" width="46" height="52" rx="4" fill="none" className={STROKE_BASE} strokeWidth="1.3" />
          <rect x="142" y="40" width="46" height="52" rx="4" className={FILL_GREEN} />
          <rect x="142" y="40" width="46" height="52" rx="4" fill="none" className={STROKE_BASE} strokeWidth="1.3" />
          <path d="M74,48 L74,20 L166,20 L166,48" fill="none" className={accentStroke} strokeWidth="1.8" />
          <circle cx="120" cy="20" r="8" className="fill-white dark:fill-zinc-900 stroke-[#1D1D1F]/70 dark:stroke-[#F5F5F7]/70" strokeWidth="1.4" />
          <text x="120" y="23.5" textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>V</text>
          <path d="M84,54 L84,36 L156,36 L156,54" fill="none" className={STROKE_AMBER} strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
        </>
      );
    case '9701-7':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={20} />
          <path d="M52,32 Q92,52 192,52" fill="none" className={accentStroke} strokeWidth="2.1" />
          <path d="M52,82 Q92,62 192,62" fill="none" className={STROKE_GREEN} strokeWidth="2.1" />
          <line x1="128" y1="24" x2="128" y2="88" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.1" />
          <text x="160" y="46" className={`${TXT} text-[9px] font-mono`}>⇄</text>
        </>
      );
    case '9701-8':
      return (
        <>
          <Axes ox={46} oy={88} x2={200} y1={20} />
          <path d="M46,88 C62,88 68,26 88,26 C112,26 126,86 196,88" fill={undefined} className={accentFill} />
          <path d="M46,88 C62,88 68,26 88,26 C112,26 126,86 196,88" fill="none" className={accentStroke} strokeWidth="2.1" />
          <path d="M46,88 C70,88 86,44 108,44 C132,44 150,86 196,88" fill="none" className={STROKE_AMBER} strokeWidth="1.7" strokeDasharray="4 2" />
          <line x1="150" y1="28" x2="150" y2="88" className={STROKE_MUTED} strokeWidth="1.2" />
          <text x="154" y="36" className={`${TXT} text-[8.5px] font-mono`}>Eₐ</text>
        </>
      );
    case '9701-9':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={20} />
          {[32, 22, 48, 40, 62, 54, 70].map((h, i) => (
            <rect key={i} x={56 + i * 19} y={88 - h} width="12" height={h} rx="2" className={i % 2 === 0 ? accentFill : FILL_GREEN} />
          ))}
          <polyline points="62,56 81,66 100,40 119,48 138,26 157,34 176,18" fill="none" className={accentStroke} strokeWidth="1.9" />
        </>
      );
    case '9701-13':
    case '9701-14':
      return (
        <>
          <polyline points="48,70 76,46 104,70 132,46 160,70 188,46" fill="none" className={accentStroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
          {id === '9701-14' && (
            <line x1="104" y1="62" x2="132" y2="38" className={accentStroke} strokeWidth="2" strokeLinecap="round" />
          )}
          {[48, 76, 104, 132, 160, 188].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 === 0 ? 70 : 46} r="4.2" className={accentDot} />
          ))}
        </>
      );
    case '9701-17':
      return (
        <>
          <line x1="76" y1="84" x2="120" y2="58" className={STROKE_BASE} strokeWidth="2" />
          <line x1="164" y1="84" x2="120" y2="58" className={STROKE_BASE} strokeWidth="2" />
          <line x1="115" y1="58" x2="115" y2="28" className={accentStroke} strokeWidth="2.2" />
          <line x1="125" y1="58" x2="125" y2="28" className={accentStroke} strokeWidth="2.2" />
          <circle cx="120" cy="24" r="7" className={DOT_AMBER} />
          <text x="120" y="27" textAnchor="middle" className="fill-white dark:fill-black text-[8px] font-bold">O</text>
          <text x="120" y="64" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>C</text>
        </>
      );
    case '9701-22':
    case '9701-37':
      return (
        <>
          <Axes ox={38} oy={88} x2={204} y1={20} />
          {[56, 74, 96, 118, 128, 152, 174].map((x, i) => {
            const h = [28, 18, 56, 36, 46, 22, 62][i];
            return <line key={x} x1={x} y1="88" x2={x} y2={88 - h} className={i === 2 || i === 6 ? accentStroke : STROKE_BASE} strokeWidth={id === '9701-37' ? '2' : '3'} strokeLinecap="round" />;
          })}
          {id === '9701-37' && (
            <path d="M90,88 L96,32 L102,88 M168,88 L174,26 L180,88" fill="none" className={accentStroke} strokeWidth="1.2" opacity="0.5" />
          )}
        </>
      );
    case '9701-23':
      return (
        <>
          {[
            [48, 28, 116],
            [48, 56, 98],
            [128, 42, 192],
            [128, 78, 192],
          ].map(([x1, y, x2], i) => (
            <line key={i} x1={x1} y1={y} x2={x2} y2={y} className={i % 2 === 0 ? accentStroke : STROKE_BASE} strokeWidth="2" />
          ))}
          <line x1="82" y1="56" x2="82" y2="29" className={STROKE_GREEN} strokeWidth="1.8" />
          <line x1="160" y1="42" x2="160" y2="77" className={STROKE_PURPLE} strokeWidth="1.8" />
        </>
      );
    case '9701-28':
      return (
        <>
          <line x1="56" y1="36" x2="96" y2="36" className={accentStroke} strokeWidth="2.4" />
          <line x1="104" y1="36" x2="144" y2="36" className={accentStroke} strokeWidth="2.4" />
          <line x1="42" y1="76" x2="82" y2="76" className={STROKE_GREEN} strokeWidth="2.4" />
          <line x1="92" y1="76" x2="132" y2="76" className={STROKE_GREEN} strokeWidth="2.4" />
          <line x1="142" y1="76" x2="182" y2="76" className={STROKE_GREEN} strokeWidth="2.4" />
          <line x1="172" y1="76" x2="172" y2="36" className={STROKE_AMBER} strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="180" y="59" className={`${TXT} text-[9px] font-mono`}>ΔE</text>
        </>
      );
    case '9701-30':
      return (
        <>
          <polygon points="120,22 152,40 152,74 120,92 88,74 88,40" className={accentFill} />
          <polygon points="120,22 152,40 152,74 120,92 88,74 88,40" fill="none" className={accentStroke} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="120" cy="57" r="19" fill="none" className={accentStroke} strokeWidth="1.8" strokeDasharray="5 3" />
        </>
      );

    // ── 9702 Physics ────────────────────────────────────────────────────────
    case '9702-1':
      return (
        <>
          <line x1="56" y1="84" x2="180" y2="84" className={STROKE_BASE} strokeWidth="1.4" />
          <line x1="56" y1="84" x2="56" y2="22" className={STROKE_BASE} strokeWidth="1.4" />
          <line x1="56" y1="84" x2="162" y2="32" className={accentStroke} strokeWidth="2.4" />
          <line x1="162" y1="32" x2="162" y2="84" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.2" />
          <circle cx="162" cy="32" r="4" className={accentDot} />
          <text x="114" y="47" className={`${TXT} text-[9.5px] font-mono`}>F</text>
        </>
      );
    case '9702-2':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M46,88 Q106,86 190,26" fill="none" className={accentStroke} strokeWidth="2.2" />
          <line x1="46" y1="88" x2="186" y2="44" className={STROKE_GREEN} strokeWidth="1.7" strokeDasharray="4 3" />
        </>
      );
    case '9702-3':
      return (
        <>
          <circle cx="80" cy="56" r="16" className={accentFill} />
          <circle cx="80" cy="56" r="16" fill="none" className={accentStroke} strokeWidth="2" />
          <line x1="99" y1="56" x2="124" y2="56" className={accentStroke} strokeWidth="2" />
          <circle cx="160" cy="56" r="16" className={FILL_GREEN} />
          <circle cx="160" cy="56" r="16" fill="none" className={STROKE_GREEN} strokeWidth="2" />
          <line x1="138" y1="56" x2="124" y2="56" className={STROKE_GREEN} strokeWidth="2" />
        </>
      );
    case '9702-4':
      return (
        <>
          <polygon points="120,62 108,86 132,86" className={STROKE_BASE} fill="none" strokeWidth="1.7" />
          <line x1="48" y1="60" x2="192" y2="60" className={accentStroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="26" x2="68" y2="56" className={STROKE_AMBER} strokeWidth="2.2" />
          <line x1="172" y1="34" x2="172" y2="56" className={STROKE_GREEN} strokeWidth="2.2" />
          <circle cx="68" cy="24" r="4" className={DOT_AMBER} />
          <circle cx="172" cy="32" r="4" className={DOT_GREEN} />
        </>
      );
    case '9702-5':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={20} />
          <rect x="66" y="34" width="28" height="54" rx="4" className={accentFill} />
          <rect x="108" y="52" width="28" height="36" rx="4" className={FILL_GREEN} />
          <rect x="150" y="70" width="28" height="18" rx="4" className={FILL_PURPLE} />
        </>
      );
    case '9702-6':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={20} />
          <path d="M46,88 L112,42 C132,29 162,32 186,48" fill="none" className={accentStroke} strokeWidth="2.2" />
          <polygon points="46,88 112,42 112,88" className={accentFill} />
        </>
      );
    case '9702-7':
      return (
        <>
          <line x1="34" y1="56" x2="206" y2="56" className={STROKE_MUTED} strokeWidth="1.2" />
          <path d="M36,56 C56,14 76,14 96,56 C116,98 136,98 156,56 C176,14 196,14 206,36" fill="none" className={accentStroke} strokeWidth="2.4" />
        </>
      );
    case '9702-8':
      return (
        <>
          <line x1="36" y1="56" x2="204" y2="56" className={STROKE_MUTED} strokeWidth="1.2" />
          <path d="M36,56 Q64,18 92,56 T148,56 T204,56" fill="none" className={accentStroke} strokeWidth="2.1" />
          <path d="M36,56 Q64,94 92,56 T148,56 T204,56" fill="none" className={accentStroke} strokeWidth="1.7" strokeDasharray="4 3" opacity="0.7" />
          {[36, 92, 148, 204].map((x) => <circle key={x} cx={x} cy="56" r="3.4" className={DOT_AMBER} />)}
        </>
      );
    case '9702-9':
      return (
        <>
          <line x1="42" y1="56" x2="198" y2="56" className={STROKE_MUTED} strokeWidth="1.2" />
          <line x1="120" y1="16" x2="120" y2="96" className={STROKE_MUTED} strokeWidth="1.2" />
          <line x1="56" y1="88" x2="184" y2="24" className={STROKE_GREEN} strokeWidth="1.8" />
          <path d="M52,72 Q96,68 120,56 Q144,44 188,40" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case '9702-10':
      return (
        <>
          <rect x="64" y="24" width="112" height="64" rx="6" fill="none" className={STROKE_BASE} strokeWidth="1.6" />
          <rect x="96" y="16" width="48" height="16" rx="3" className="fill-white dark:fill-zinc-900 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
          <rect x="96" y="80" width="48" height="16" rx="3" className="fill-white dark:fill-zinc-900 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
          <circle cx="64" cy="56" r="8" className="fill-white dark:fill-zinc-900 stroke-[#1D1D1F]/70 dark:stroke-[#F5F5F7]/70" strokeWidth="1.4" />
        </>
      );
    case '9702-11':
      return (
        <>
          <circle cx="152" cy="56" r="14" className={FILL_PURPLE} />
          <circle cx="152" cy="56" r="14" fill="none" className={STROKE_PURPLE} strokeWidth="1.9" />
          <path d="M40,36 Q148,36 176,18" fill="none" className={accentStroke} strokeWidth="1.8" />
          <path d="M40,56 Q128,56 112,24" fill="none" className={STROKE_AMBER} strokeWidth="2" />
          <path d="M40,76 Q148,76 176,94" fill="none" className={accentStroke} strokeWidth="1.8" />
        </>
      );
    case '9702-12':
      return (
        <>
          <circle cx="120" cy="56" r="34" fill="none" className={STROKE_MUTED} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="120" cy="22" r="5.5" className={accentDot} />
          <line x1="120" y1="22" x2="120" y2="54" className={STROKE_AMBER} strokeWidth="2.1" />
          <line x1="126" y1="22" x2="168" y2="22" className={accentStroke} strokeWidth="2.1" />
          <circle cx="120" cy="56" r="3" className="fill-current opacity-60" />
        </>
      );
    case '9702-13':
      return (
        <>
          <circle cx="120" cy="56" r="16" className={accentFill} />
          <circle cx="120" cy="56" r="16" fill="none" className={accentStroke} strokeWidth="2" />
          {[0, 60, 120, 180, 240, 300].map((d) => {
            const r = (d * Math.PI) / 180;
            return <line key={d} x1={120 + Math.cos(r) * 44} y1={56 + Math.sin(r) * 44} x2={120 + Math.cos(r) * 20} y2={56 + Math.sin(r) * 20} className={accentStroke} strokeWidth="1.6" />;
          })}
        </>
      );
    case '9702-14':
      return (
        <>
          <rect x="60" y="34" width="46" height="44" rx="8" className="fill-[#DC2626]/14 dark:fill-[#FF6961]/20 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" />
          <rect x="134" y="34" width="46" height="44" rx="8" className={accentFill} />
          <rect x="134" y="34" width="46" height="44" rx="8" fill="none" className={accentStroke} strokeWidth="1.6" />
          <line x1="108" y1="56" x2="132" y2="56" className={STROKE_AMBER} strokeWidth="2" strokeDasharray="3 2" />
          <text x="83" y="60" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>T₁</text>
          <text x="157" y="60" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>T₂</text>
        </>
      );
    case '9702-15':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <path d="M62,24 Q94,68 188,78" fill="none" className={STROKE_AMBER} strokeWidth="2" />
          <path d="M62,46 Q96,76 188,84" fill="none" className={accentStroke} strokeWidth="2" />
        </>
      );
    case '9702-16':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <path d="M74,34 L168,34 Q158,72 114,76 L74,76 Z" className={accentFill} />
          <path d="M74,34 L168,34 Q158,72 114,76 L74,76 Z" fill="none" className={accentStroke} strokeWidth="1.9" />
        </>
      );
    case '9702-17':
      return (
        <>
          <line x1="48" y1="28" x2="192" y2="28" className={STROKE_MUTED} strokeDasharray="4 3" strokeWidth="1.4" />
          <path d="M56,28 Q120,136 184,28" fill="none" className={accentStroke} strokeWidth="2.1" />
          <path d="M56,82 Q120,-26 184,82" fill="none" className={STROKE_GREEN} strokeWidth="2.1" />
        </>
      );
    case '9702-18':
      return (
        <>
          <line x1="62" y1="24" x2="178" y2="24" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="62" y1="88" x2="178" y2="88" className={accentStroke} strokeWidth="3.2" strokeLinecap="round" />
          {[76, 98, 120, 142, 164].map((x) => <line key={x} x1={x} y1="28" x2={x} y2="84" className={accentStroke} strokeWidth="1.4" />)}
        </>
      );
    case '9702-19':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M46,24 Q78,70 192,84" fill="none" className={accentStroke} strokeWidth="2.4" />
          <line x1="94" y1="64" x2="94" y2="88" className={STROKE_AMBER} strokeDasharray="3 3" strokeWidth="1.3" />
          <circle cx="94" cy="64" r="3.5" className={DOT_AMBER} />
        </>
      );
    case '9702-20':
      return (
        <>
          {[76, 98, 120, 142, 164].map((x) => <ellipse key={x} cx={x} cy="56" rx="7" ry="26" fill="none" className={STROKE_AMBER} strokeWidth="2" />)}
          <line x1="44" y1="56" x2="196" y2="56" className={accentStroke} strokeWidth="2" />
        </>
      );
    case '9702-21':
      return (
        <>
          <line x1="36" y1="78" x2="204" y2="78" className={STROKE_MUTED} strokeWidth="1.2" />
          <path d="M36,78 Q64,22 92,78 Q120,22 148,78 Q176,22 204,78" fill="none" className={accentStroke} strokeWidth="1.6" strokeDasharray="3 2" opacity="0.5" />
          <path d="M48,58 Q64,34 80,44 L106,52 Q120,34 134,44 L160,52 Q176,34 192,44" fill="none" className={STROKE_GREEN} strokeWidth="2.2" />
        </>
      );
    case '9702-22':
      return (
        <>
          <line x1="42" y1="70" x2="198" y2="70" className={STROKE_BASE} strokeWidth="1.3" />
          <line x1="74" y1="20" x2="74" y2="94" className={STROKE_BASE} strokeWidth="1.3" />
          <line x1="74" y1="88" x2="180" y2="24" className={accentStroke} strokeWidth="2.3" />
          <circle cx="104" cy="70" r="3.4" className={DOT_GREEN} />
        </>
      );
    case '9702-23':
      return (
        <>
          <Axes ox={46} oy={88} x2={200} y1={20} />
          <path d="M52,82 L60,36 L70,50 L92,28 Q132,26 196,42" fill="none" className={accentStroke} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="92" cy="28" r="3.5" className={DOT_GREEN} />
        </>
      );
    case '9702-24':
      return (
        <>
          <circle cx="120" cy="56" r="32" fill="none" className={STROKE_MUTED} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="68" y1="56" x2="172" y2="56" className={STROKE_GREEN} strokeWidth="2.2" />
          <circle cx="120" cy="56" r="5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        </>
      );
    case '9702-25':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M52,86 Q76,18 96,48 Q124,78 192,84" fill="none" className={accentStroke} strokeWidth="2.1" />
          <path d="M58,86 Q98,42 122,64 Q148,80 192,85" fill="none" className={STROKE_AMBER} strokeWidth="1.8" />
        </>
      );

    // ── 9708 Economics ──────────────────────────────────────────────────────
    case '9708-1':
      return (
        <>
          <Axes ox={48} oy={88} x2={196} y1={20} />
          <path d="M48,28 Q144,32 164,88" fill={undefined} className={accentFill} />
          <path d="M48,28 Q144,32 164,88" fill="none" className={accentStroke} strokeWidth="2.3" />
          <circle cx="128" cy="48" r="3.5" className={DOT_GREEN} />
        </>
      );
    case '9708-2':
    case '9708-3':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <line x1="62" y1="28" x2="180" y2="82" className={accentStroke} strokeWidth="2.1" />
          <line x1="62" y1="82" x2="180" y2="28" className={STROKE_GREEN} strokeWidth="2.1" />
          {id === '9708-3' && <line x1="56" y1="68" x2="164" y2="18" className={STROKE_AMBER} strokeWidth="1.6" strokeDasharray="4 3" />}
          <circle cx="121" cy="55" r="3.8" className={DOT_AMBER} />
        </>
      );
    case '9708-4':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <path d="M58,82 L134,76 Q162,70 166,24" fill="none" className={STROKE_GREEN} strokeWidth="2.2" />
          <line x1="70" y1="28" x2="178" y2="76" className={accentStroke} strokeWidth="2" />
          <line x1="92" y1="28" x2="196" y2="74" className={STROKE_AMBER} strokeWidth="1.6" strokeDasharray="4 3" />
        </>
      );
    case '9708-5':
    case '9708-6':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          {[32, 54, 42, 68].map((h, i) => (
            <rect key={i} x={68 + i * 28} y={88 - h} width="18" height={h} rx="3" className={i % 2 === 0 ? accentFill : FILL_GREEN} />
          ))}
        </>
      );
    case '9708-7':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <path d="M62,24 Q92,68 176,78" fill="none" className={accentStroke} strokeWidth="2.2" />
          <line x1="60" y1="30" x2="168" y2="88" className={STROKE_AMBER} strokeWidth="1.7" />
          <circle cx="106" cy="55" r="3.6" className={DOT_GREEN} />
        </>
      );
    case '9708-8':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <line x1="62" y1="80" x2="176" y2="30" className={STROKE_GREEN} strokeWidth="2" />
          <line x1="56" y1="68" x2="164" y2="20" className={STROKE_AMBER} strokeWidth="1.8" strokeDasharray="4 2" />
          <line x1="62" y1="28" x2="176" y2="80" className={accentStroke} strokeWidth="2" />
        </>
      );
    case '9708-9':
      return (
        <>
          <rect x="44" y="42" width="52" height="28" rx="6" className={accentFill} />
          <rect x="144" y="42" width="52" height="28" rx="6" className={FILL_GREEN} />
          <path d="M70,42 Q120,12 170,42" fill="none" className={accentStroke} strokeWidth="1.8" />
          <path d="M170,70 Q120,100 70,70" fill="none" className={STROKE_GREEN} strokeWidth="1.8" />
        </>
      );
    case '9708-10':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <line x1="120" y1="24" x2="120" y2="88" className={STROKE_MUTED} strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M62,28 Q94,76 184,82" fill="none" className={accentStroke} strokeWidth="2.3" />
        </>
      );
    case '9708-11':
      return (
        <>
          <circle cx="120" cy="56" r="30" fill="none" className={accentStroke} strokeWidth="1.8" />
          <ellipse cx="120" cy="56" rx="14" ry="30" fill="none" className={STROKE_MUTED} strokeWidth="1.3" />
          <line x1="90" y1="56" x2="150" y2="56" className={STROKE_MUTED} strokeWidth="1.3" />
          <path d="M95,40 Q120,46 145,40" fill="none" className={STROKE_GREEN} strokeWidth="1.4" />
        </>
      );

    // ── 9709 Mathematics ────────────────────────────────────────────────────
    case '9709-1.1':
      return (
        <>
          <line x1="42" y1="74" x2="198" y2="74" className={STROKE_BASE} strokeWidth="1.3" />
          <line x1="120" y1="16" x2="120" y2="94" className={STROKE_MUTED} strokeWidth="1.2" />
          <path d="M64,22 Q120,136 176,22" fill="none" className={accentStroke} strokeWidth="2.4" />
          <circle cx="88" cy="74" r="3.4" className={DOT_GREEN} />
          <circle cx="152" cy="74" r="3.4" className={DOT_GREEN} />
        </>
      );
    case '9709-1.2':
      return (
        <>
          <Axes ox={56} oy={88} x2={192} y1={18} />
          <line x1="56" y1="88" x2="146" y2="18" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.3" />
          <path d="M66,86 Q96,68 126,24" fill="none" className={accentStroke} strokeWidth="2.2" />
          <path d="M62,80 Q106,62 178,44" fill="none" className={STROKE_GREEN} strokeWidth="2" />
        </>
      );
    case '9709-1.3':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <circle cx="128" cy="52" r="26" fill="none" className={accentStroke} strokeWidth="2" />
          <line x1="72" y1="84" x2="178" y2="24" className={STROKE_GREEN} strokeWidth="1.8" />
          <circle cx="128" cy="52" r="3" className={accentDot} />
        </>
      );
    case '9709-1.4':
      return (
        <>
          <circle cx="116" cy="58" r="34" fill="none" className={STROKE_MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M116,58 L150,58 A34,34 0 0,0 132,28 Z" className={accentFill} />
          <path d="M150,58 A34,34 0 0,0 132,28" fill="none" className={accentStroke} strokeWidth="2.5" />
          <line x1="116" y1="58" x2="150" y2="58" className={STROKE_BASE} strokeWidth="1.5" />
          <line x1="116" y1="58" x2="132" y2="28" className={STROKE_BASE} strokeWidth="1.5" />
        </>
      );
    case '9709-1.5':
      return (
        <>
          <line x1="36" y1="56" x2="204" y2="56" className={STROKE_BASE} strokeWidth="1.2" />
          <path d="M36,56 C58,12 80,12 102,56 C124,100 146,100 168,56 C180,32 194,20 204,28" fill="none" className={accentStroke} strokeWidth="2.2" />
          <path d="M36,24 C58,24 80,88 102,88 C124,88 146,24 168,24 C180,24 194,56 204,56" fill="none" className={STROKE_GREEN} strokeWidth="1.6" strokeDasharray="4 3" />
        </>
      );
    case '9709-1.6':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          {[68, 48, 34, 24, 16, 11].map((h, i) => (
            <rect key={i} x={60 + i * 21} y={88 - h} width="13" height={h} rx="2" className={i === 0 ? accentFill : FILL_GREEN} />
          ))}
        </>
      );
    case '9709-1.7':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M56,82 Q128,80 178,24" fill="none" className={accentStroke} strokeWidth="2.2" />
          <line x1="88" y1="86" x2="182" y2="28" className={STROKE_AMBER} strokeWidth="1.8" />
          <circle cx="136" cy="56" r="3.8" className={DOT_AMBER} />
        </>
      );
    case '9709-1.8':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M74,88 L74,64 Q118,18 164,46 L164,88 Z" className={accentFill} />
          <path d="M54,78 Q116,18 188,58" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case '9709-3.2':
      return (
        <>
          <Axes ox={56} oy={88} x2={192} y1={18} />
          <line x1="56" y1="88" x2="144" y2="18" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.2" />
          <path d="M62,84 Q108,82 126,20" fill="none" className={accentStroke} strokeWidth="2.2" />
          <path d="M64,86 Q86,48 180,38" fill="none" className={STROKE_PURPLE} strokeWidth="2.2" />
        </>
      );
    case '9709-3.7':
      return (
        <>
          <line x1="112" y1="62" x2="112" y2="18" className={STROKE_MUTED} strokeWidth="1.3" />
          <line x1="112" y1="62" x2="184" y2="62" className={STROKE_MUTED} strokeWidth="1.3" />
          <line x1="112" y1="62" x2="72" y2="90" className={STROKE_MUTED} strokeWidth="1.3" />
          <line x1="112" y1="62" x2="162" y2="30" className={accentStroke} strokeWidth="2.4" />
          <circle cx="162" cy="30" r="3.8" className={accentDot} />
        </>
      );
    case '9709-3.9':
      return (
        <>
          <line x1="48" y1="64" x2="192" y2="64" className={STROKE_BASE} strokeWidth="1.3" />
          <line x1="96" y1="18" x2="96" y2="92" className={STROKE_BASE} strokeWidth="1.3" />
          <line x1="96" y1="64" x2="156" y2="28" className={accentStroke} strokeWidth="2.3" />
          <line x1="156" y1="28" x2="156" y2="64" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.2" />
          <circle cx="156" cy="28" r="3.6" className={DOT_PURPLE} />
          <text x="164" y="29" className={`${TXT} text-[9px] font-mono`}>z</text>
        </>
      );
    case '9709-4.1':
      return (
        <>
          <polygon points="56,86 184,86 184,28" fill="none" className={STROKE_BASE} strokeWidth="1.5" />
          <rect x="108" y="42" width="24" height="18" transform="rotate(-24 120 51)" className={accentFill} />
          <rect x="108" y="42" width="24" height="18" transform="rotate(-24 120 51)" fill="none" className={accentStroke} strokeWidth="1.8" />
        </>
      );
    case '9709-4.2':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={20} />
          <polygon points="46,88 86,34 156,34 188,88" className={accentFill} />
          <polyline points="46,88 86,34 156,34 188,88" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case '9709-5.1':
      return (
        <>
          <line x1="56" y1="56" x2="184" y2="56" className={STROKE_MUTED} strokeWidth="1.6" />
          <rect x="86" y="38" width="66" height="36" rx="3" className={accentFill} />
          <rect x="86" y="38" width="66" height="36" rx="3" fill="none" className={accentStroke} strokeWidth="2" />
          <line x1="126" y1="38" x2="126" y2="74" className={STROKE_GREEN} strokeWidth="2.2" />
          <line x1="56" y1="46" x2="56" y2="66" className={STROKE_BASE} strokeWidth="1.8" />
          <line x1="184" y1="46" x2="184" y2="66" className={STROKE_BASE} strokeWidth="1.8" />
        </>
      );
    case '9709-5.5':
    case '9709-6.5':
      return (
        <>
          <Axes ox={38} oy={88} x2={202} y1={18} />
          <path d="M42,88 C74,88 86,24 120,24 C154,24 166,88 198,88" className={accentFill} />
          <path d="M42,88 C74,88 86,24 120,24 C154,24 166,88 198,88" fill="none" className={accentStroke} strokeWidth="2.2" />
          {id === '9709-6.5' && (
            <path d="M156,64 C166,80 176,88 198,88 L156,88 Z" className="fill-[#DC2626]/30 dark:fill-[#FF6961]/35" />
          )}
          <line x1="120" y1="24" x2="120" y2="88" className={STROKE_MUTED} strokeDasharray="3 3" strokeWidth="1.2" />
        </>
      );
    case '9709-6.1':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          {[22, 46, 66, 56, 36, 19, 10].map((h, i) => (
            <rect key={i} x={58 + i * 19} y={88 - h} width="12" height={h} rx="2" className={i === 2 ? accentFill : FILL_PURPLE} />
          ))}
        </>
      );
    default:
      return null;
  }
}

function renderCategoryPrimitive(category: CardArtCategory, accentStroke: string, accentFill: string, accentDot: string): ReactNode {
  switch (category) {
    case 'chem-physical':
      return (
        <>
          <Axes ox={48} oy={88} x2={196} y1={20} />
          <path d="M56,78 Q94,28 128,44 T190,62" fill="none" className={accentStroke} strokeWidth="2.2" />
          <circle cx="128" cy="44" r="3.6" className={accentDot} />
        </>
      );
    case 'chem-inorganic':
      return (
        <>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={72 + c * 24}
                cy={28 + r * 20}
                r={(r + c) % 2 === 0 ? 5.2 : 3.2}
                className={(r + c) % 2 === 0 ? accentFill : FILL_GREEN}
                strokeWidth="1.2"
              />
            ))
          )}
        </>
      );
    case 'chem-organic':
      return (
        <>
          <polygon points="104,26 132,42 132,74 104,90 76,74 76,42" className={accentFill} />
          <polygon points="104,26 132,42 132,74 104,90 76,74 76,42" fill="none" className={accentStroke} strokeWidth="2" />
          <line x1="132" y1="42" x2="162" y2="28" className={STROKE_BASE} strokeWidth="2" />
          <circle cx="166" cy="26" r="5" className={accentDot} />
        </>
      );
    case 'phys-mechanics':
      return (
        <>
          <line x1="56" y1="84" x2="184" y2="84" className={STROKE_BASE} strokeWidth="1.5" />
          <rect x="86" y="48" width="38" height="36" rx="4" className={accentFill} />
          <rect x="86" y="48" width="38" height="36" rx="4" fill="none" className={accentStroke} strokeWidth="1.8" />
          <line x1="126" y1="66" x2="176" y2="66" className={STROKE_GREEN} strokeWidth="2.2" />
          <circle cx="176" cy="66" r="3" className={DOT_GREEN} />
        </>
      );
    case 'phys-waves':
      return (
        <>
          <line x1="36" y1="56" x2="204" y2="56" className={STROKE_MUTED} strokeWidth="1.2" />
          <path d="M36,56 Q64,18 92,56 T148,56 T204,56" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case 'phys-electricity':
      return (
        <>
          <rect x="64" y="28" width="112" height="56" rx="8" fill="none" className={STROKE_BASE} strokeWidth="1.6" />
          <rect x="96" y="20" width="48" height="16" rx="3" className={accentFill} />
          <rect x="96" y="20" width="48" height="16" rx="3" fill="none" className={accentStroke} strokeWidth="1.6" />
        </>
      );
    case 'phys-modern':
      return (
        <>
          <circle cx="120" cy="56" r="32" fill="none" className={STROKE_MUTED} strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx="120" cy="56" r="20" fill="none" className={accentStroke} strokeWidth="1.8" />
          <circle cx="120" cy="56" r="6" className={accentDot} />
        </>
      );
    case 'econ-micro':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <line x1="64" y1="28" x2="178" y2="82" className={accentStroke} strokeWidth="2" />
          <line x1="64" y1="82" x2="178" y2="28" className={STROKE_GREEN} strokeWidth="2" />
        </>
      );
    case 'econ-macro':
      return (
        <>
          <Axes ox={48} oy={88} x2={198} y1={20} />
          <polyline points="56,78 96,60 130,66 186,28" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case 'maths-pure':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <path d="M56,78 Q120,8 184,78" fill="none" className={accentStroke} strokeWidth="2.2" />
        </>
      );
    case 'maths-stats':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          {[28, 52, 68, 46, 26].map((h, i) => (
            <rect key={i} x={62 + i * 24} y={88 - h} width="16" height={h} rx="2" className={accentFill} />
          ))}
        </>
      );
    case 'maths-mechanics':
      return (
        <>
          <Axes ox={46} oy={88} x2={198} y1={18} />
          <line x1="46" y1="88" x2="180" y2="28" className={accentStroke} strokeWidth="2.2" />
        </>
      );
  }
}

export function SyllabusCardArt({ topic }: { topic: SyllabusTopic }) {
  const category = getCategoryForTopic(topic);
  const isA2 = topic.level === 'A2';
  const accentStroke = isA2 ? STROKE_PURPLE : STROKE_BLUE;
  const accentFill = isA2 ? FILL_PURPLE : FILL_BLUE;
  const accentDot = isA2 ? DOT_PURPLE : DOT_BLUE;

  const specific = renderSpecificArt(topic.id, accentStroke, accentFill, accentDot);

  return (
    <svg
      viewBox="0 0 240 112"
      className="w-full h-full max-w-[260px] transition-transform duration-300 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <GridBackdrop />
      {specific ?? renderCategoryPrimitive(category, accentStroke, accentFill, accentDot)}
    </svg>
  );
}
