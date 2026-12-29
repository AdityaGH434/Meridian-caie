import { useId, type ReactNode } from 'react';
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
  if (topic.code.startsWith('4.')) return 'maths-mechanics';
  if (topic.code.startsWith('5.') || topic.code.startsWith('6.')) return 'maths-stats';
  return 'maths-pure';
}

const SPECIFIC_ART_IDS = new Set<string>([
  // 9701 Chemistry (all 37)
  '9701-1', '9701-2', '9701-3', '9701-4', '9701-5', '9701-6', '9701-7', '9701-8',
  '9701-9', '9701-10', '9701-11', '9701-12', '9701-13', '9701-14', '9701-15', '9701-16',
  '9701-17', '9701-18', '9701-19', '9701-20', '9701-21', '9701-22', '9701-23', '9701-24',
  '9701-25', '9701-26', '9701-27', '9701-28', '9701-29', '9701-30', '9701-31', '9701-32',
  '9701-33', '9701-34', '9701-35', '9701-36', '9701-37',
  // 9702 Physics (all 25)
  '9702-1', '9702-2', '9702-3', '9702-4', '9702-5', '9702-6', '9702-7', '9702-8',
  '9702-9', '9702-10', '9702-11', '9702-12', '9702-13', '9702-14', '9702-15', '9702-16',
  '9702-17', '9702-18', '9702-19', '9702-20', '9702-21', '9702-22', '9702-23', '9702-24',
  '9702-25',
  // 9708 Economics (all 11)
  '9708-1', '9708-2', '9708-3', '9708-4', '9708-5', '9708-6', '9708-7', '9708-8',
  '9708-9', '9708-10', '9708-11',
  // 9709 Mathematics (all 32)
  '9709-1.1', '9709-1.2', '9709-1.3', '9709-1.4', '9709-1.5', '9709-1.6', '9709-1.7', '9709-1.8',
  '9709-2.1', '9709-3.1', '9709-3.2', '9709-3.3', '9709-3.4', '9709-3.5', '9709-3.6', '9709-3.7',
  '9709-3.8', '9709-3.9', '9709-4.1', '9709-4.2', '9709-4.3', '9709-4.5', '9709-5.1', '9709-5.2',
  '9709-5.3', '9709-5.4', '9709-5.5', '9709-6.1', '9709-6.2', '9709-6.3', '9709-6.4', '9709-6.5',
]);

export function usesCategoryFallback(topicId: string): boolean {
  return !SPECIFIC_ART_IDS.has(topicId);
}

// ── 30° Isometric Projection Helpers ────────────────────────────────────────
const COS30 = 0.866;
const SIN30 = 0.5;
const OX = 120;
const OY = 76;

type Pt = [number, number];
type Tone = 'accent' | 'teal' | 'amber' | 'rose' | 'slate' | 'emerald' | 'violet' | 'glass';

function iso(x: number, y: number, z = 0, ox = OX, oy = OY): Pt {
  return [
    +(ox + (x - y) * COS30).toFixed(1),
    +(oy + (x + y) * SIN30 - z).toFixed(1),
  ];
}

function pts(points: Pt[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

function pathFromPts(points: Pt[], close = false): string {
  if (!points.length) return '';
  return `M${points[0][0]},${points[0][1]}${points.slice(1).map(([x, y]) => `L${x},${y}`).join('')}${close ? 'Z' : ''}`;
}

interface Palette {
  top: string;
  left: string;
  right: string;
  stroke: string;
  rim: string;
  sph: string;
  fill: string;
  dot: string;
}

function makePalettes(uid: string, isA2: boolean): Record<Tone, Palette> {
  const accentTop = isA2
    ? 'fill-[#C4B5FD] dark:fill-[#A78BFA]'
    : 'fill-[#60A5FA] dark:fill-[#3B82F6]';
  const accentLeft = isA2
    ? 'fill-[#8B5CF6] dark:fill-[#7C3AED]'
    : 'fill-[#2563EB] dark:fill-[#2563EB]';
  const accentRight = isA2
    ? 'fill-[#6D28D9] dark:fill-[#5B21B6]'
    : 'fill-[#1D4ED8] dark:fill-[#1E40AF]';
  const accentStroke = isA2
    ? 'stroke-[#7C3AED] dark:stroke-[#C4B5FD]'
    : 'stroke-[#0071E3] dark:stroke-[#60A5FA]';
  const accentFill = isA2
    ? 'fill-[#8B5CF6]/25 dark:fill-[#A78BFA]/30'
    : 'fill-[#0071E3]/22 dark:fill-[#3B82F6]/28';
  const accentDot = isA2
    ? 'fill-[#7C3AED] dark:fill-[#C4B5FD]'
    : 'fill-[#0071E3] dark:fill-[#60A5FA]';

  return {
    accent: {
      top: accentTop,
      left: accentLeft,
      right: accentRight,
      stroke: accentStroke,
      rim: 'stroke-white/55 dark:stroke-white/30',
      sph: `url(#${uid}-sph-accent)`,
      fill: accentFill,
      dot: accentDot,
    },
    teal: {
      top: 'fill-[#5EEAD4] dark:fill-[#2DD4BF]',
      left: 'fill-[#14B8A6] dark:fill-[#0D9488]',
      right: 'fill-[#0F766E] dark:fill-[#115E59]',
      stroke: 'stroke-[#0D9488] dark:stroke-[#5EEAD4]',
      rim: 'stroke-white/50 dark:stroke-white/25',
      sph: `url(#${uid}-sph-teal)`,
      fill: 'fill-[#14B8A6]/24 dark:fill-[#2DD4BF]/26',
      dot: 'fill-[#0D9488] dark:fill-[#5EEAD4]',
    },
    emerald: {
      top: 'fill-[#6EE7B7] dark:fill-[#34D399]',
      left: 'fill-[#10B981] dark:fill-[#059669]',
      right: 'fill-[#047857] dark:fill-[#065F46]',
      stroke: 'stroke-[#059669] dark:stroke-[#6EE7B7]',
      rim: 'stroke-white/50 dark:stroke-white/25',
      sph: `url(#${uid}-sph-emerald)`,
      fill: 'fill-[#10B981]/24 dark:fill-[#34D399]/26',
      dot: 'fill-[#059669] dark:fill-[#6EE7B7]',
    },
    amber: {
      top: 'fill-[#FDE68A] dark:fill-[#FCD34D]',
      left: 'fill-[#F59E0B] dark:fill-[#D97706]',
      right: 'fill-[#B45309] dark:fill-[#92400E]',
      stroke: 'stroke-[#D97706] dark:stroke-[#FCD34D]',
      rim: 'stroke-white/60 dark:stroke-white/30',
      sph: `url(#${uid}-sph-amber)`,
      fill: 'fill-[#F59E0B]/24 dark:fill-[#FBBF24]/26',
      dot: 'fill-[#D97706] dark:fill-[#FCD34D]',
    },
    rose: {
      top: 'fill-[#FDA4AF] dark:fill-[#FB7185]',
      left: 'fill-[#F43F5E] dark:fill-[#E11D48]',
      right: 'fill-[#BE123C] dark:fill-[#9F1239]',
      stroke: 'stroke-[#E11D48] dark:stroke-[#FDA4AF]',
      rim: 'stroke-white/50 dark:stroke-white/25',
      sph: `url(#${uid}-sph-rose)`,
      fill: 'fill-[#F43F5E]/24 dark:fill-[#FB7185]/26',
      dot: 'fill-[#E11D48] dark:fill-[#FDA4AF]',
    },
    violet: {
      top: 'fill-[#DDD6FE] dark:fill-[#A78BFA]',
      left: 'fill-[#8B5CF6] dark:fill-[#7C3AED]',
      right: 'fill-[#5B21B6] dark:fill-[#4C1D95]',
      stroke: 'stroke-[#7C3AED] dark:stroke-[#C4B5FD]',
      rim: 'stroke-white/55 dark:stroke-white/28',
      sph: `url(#${uid}-sph-violet)`,
      fill: 'fill-[#8B5CF6]/24 dark:fill-[#A78BFA]/28',
      dot: 'fill-[#7C3AED] dark:fill-[#C4B5FD]',
    },
    slate: {
      top: 'fill-[#FFFFFF] dark:fill-[#52525B]',
      left: 'fill-[#CBD5E1] dark:fill-[#3F3F46]',
      right: 'fill-[#94A3B8] dark:fill-[#27272A]',
      stroke: 'stroke-[#64748B] dark:stroke-[#A1A1AA]',
      rim: 'stroke-white/75 dark:stroke-white/22',
      sph: `url(#${uid}-sph-slate)`,
      fill: 'fill-[#94A3B8]/20 dark:fill-[#71717A]/26',
      dot: 'fill-[#475569] dark:fill-[#D4D4D8]',
    },
    glass: {
      top: 'fill-white/55 dark:fill-white/18',
      left: 'fill-white/32 dark:fill-white/10',
      right: 'fill-[#CBD5E1]/35 dark:fill-white/6',
      stroke: 'stroke-[#94A3B8]/70 dark:stroke-white/28',
      rim: 'stroke-white/80 dark:stroke-white/38',
      sph: `url(#${uid}-glass)`,
      fill: 'fill-white/28 dark:fill-white/10',
      dot: 'fill-[#64748B] dark:fill-[#CBD5E1]',
    },
  };
}

// ── Shared Collision-Free SVG Defs (zero heavy <feDropShadow> filters) ──────
function IsoDefs({ uid, isA2 }: { uid: string; isA2: boolean }) {
  return (
    <defs>
      <radialGradient id={`${uid}-stage`} cx="50%" cy="46%" r="58%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" className="text-white dark:text-zinc-700" />
        <stop offset="70%" stopColor="currentColor" stopOpacity="0.06" className="text-slate-300 dark:text-zinc-800" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" className="text-slate-400 dark:text-zinc-900" />
      </radialGradient>

      <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" className="text-[#0F172A] dark:text-black" />
        <stop offset="65%" stopColor="currentColor" stopOpacity="0.1" className="text-[#0F172A] dark:text-black" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" className="text-[#0F172A] dark:text-black" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-accent`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className={isA2 ? 'text-[#EDE9FE] dark:text-[#DDD6FE]' : 'text-[#DBEAFE] dark:text-[#93C5FD]'} />
        <stop offset="45%" stopColor="currentColor" className={isA2 ? 'text-[#8B5CF6] dark:text-[#8B5CF6]' : 'text-[#3B82F6] dark:text-[#2563EB]'} />
        <stop offset="100%" stopColor="currentColor" className={isA2 ? 'text-[#4C1D95] dark:text-[#4C1D95]' : 'text-[#1E3A8A] dark:text-[#172554]'} />
      </radialGradient>

      <radialGradient id={`${uid}-sph-teal`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-[#CCFBF1] dark:text-[#99F6E4]" />
        <stop offset="48%" stopColor="currentColor" className="text-[#14B8A6] dark:text-[#0D9488]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#115E59] dark:text-[#042F2E]" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-emerald`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-[#D1FAE5] dark:text-[#A7F3D0]" />
        <stop offset="48%" stopColor="currentColor" className="text-[#10B981] dark:text-[#059669]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#065F46] dark:text-[#022C22]" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-amber`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-[#FEF3C7] dark:text-[#FDE68A]" />
        <stop offset="48%" stopColor="currentColor" className="text-[#F59E0B] dark:text-[#D97706]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#92400E] dark:text-[#451A03]" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-rose`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-[#FFE4E6] dark:text-[#FECDD3]" />
        <stop offset="48%" stopColor="currentColor" className="text-[#F43F5E] dark:text-[#E11D48]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#9F1239] dark:text-[#4C0519]" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-violet`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-[#EDE9FE] dark:text-[#DDD6FE]" />
        <stop offset="48%" stopColor="currentColor" className="text-[#8B5CF6] dark:text-[#7C3AED]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#4C1D95] dark:text-[#2E1065]" />
      </radialGradient>

      <radialGradient id={`${uid}-sph-slate`} cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="currentColor" className="text-white dark:text-[#D4D4D8]" />
        <stop offset="52%" stopColor="currentColor" className="text-[#94A3B8] dark:text-[#52525B]" />
        <stop offset="100%" stopColor="currentColor" className="text-[#334155] dark:text-[#18181B]" />
      </radialGradient>

      <linearGradient id={`${uid}-glass`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.68" className="text-white dark:text-zinc-400" />
        <stop offset="28%" stopColor="currentColor" stopOpacity="0.24" className="text-white dark:text-zinc-600" />
        <stop offset="72%" stopColor="currentColor" stopOpacity="0.12" className="text-slate-300 dark:text-zinc-700" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.48" className="text-white dark:text-zinc-500" />
      </linearGradient>

      <linearGradient id={`${uid}-liq-accent`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.88" className={isA2 ? 'text-[#A78BFA] dark:text-[#8B5CF6]' : 'text-[#60A5FA] dark:text-[#3B82F6]'} />
        <stop offset="50%" stopColor="currentColor" stopOpacity="0.72" className={isA2 ? 'text-[#7C3AED] dark:text-[#6D28D9]' : 'text-[#2563EB] dark:text-[#1D4ED8]'} />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" className={isA2 ? 'text-[#5B21B6] dark:text-[#4C1D95]' : 'text-[#1D4ED8] dark:text-[#1E3A8A]'} />
      </linearGradient>

      <linearGradient id={`${uid}-liq-teal`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" className="text-[#5EEAD4] dark:text-[#2DD4BF]" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.72" className="text-[#14B8A6] dark:text-[#0D9488]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.88" className="text-[#0F766E] dark:text-[#115E59]" />
      </linearGradient>

      <linearGradient id={`${uid}-liq-amber`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.88" className="text-[#FDE68A] dark:text-[#FCD34D]" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.76" className="text-[#F59E0B] dark:text-[#D97706]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" className="text-[#B45309] dark:text-[#92400E]" />
      </linearGradient>

      <linearGradient id={`${uid}-liq-emerald`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" className="text-[#6EE7B7] dark:text-[#34D399]" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.72" className="text-[#10B981] dark:text-[#059669]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.88" className="text-[#047857] dark:text-[#065F46]" />
      </linearGradient>

      <linearGradient id={`${uid}-liq-rose`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" className="text-[#FDA4AF] dark:text-[#FB7185]" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.74" className="text-[#F43F5E] dark:text-[#E11D48]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" className="text-[#BE123C] dark:text-[#9F1239]" />
      </linearGradient>

      <linearGradient id={`${uid}-liq-violet`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.86" className="text-[#DDD6FE] dark:text-[#A78BFA]" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.74" className="text-[#8B5CF6] dark:text-[#7C3AED]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" className="text-[#5B21B6] dark:text-[#4C1D95]" />
      </linearGradient>

      <linearGradient id={`${uid}-plane-accent`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.58" className={isA2 ? 'text-[#DDD6FE] dark:text-[#A78BFA]' : 'text-[#BFDBFE] dark:text-[#60A5FA]'} />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" className={isA2 ? 'text-[#7C3AED] dark:text-[#6D28D9]' : 'text-[#2563EB] dark:text-[#1D4ED8]'} />
      </linearGradient>

      <linearGradient id={`${uid}-plane-teal`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.52" className="text-[#99F6E4] dark:text-[#2DD4BF]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.16" className="text-[#0F766E] dark:text-[#0D9488]" />
      </linearGradient>

      <linearGradient id={`${uid}-plane-amber`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.54" className="text-[#FEF08A] dark:text-[#FCD34D]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" className="text-[#B45309] dark:text-[#D97706]" />
      </linearGradient>

      <linearGradient id={`${uid}-plane-emerald`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.54" className="text-[#A7F3D0] dark:text-[#34D399]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" className="text-[#047857] dark:text-[#059669]" />
      </linearGradient>

      <linearGradient id={`${uid}-plane-rose`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.54" className="text-[#FECDD3] dark:text-[#FB7185]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" className="text-[#BE123C] dark:text-[#E11D48]" />
      </linearGradient>

      <linearGradient id={`${uid}-plane-violet`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.56" className="text-[#DDD6FE] dark:text-[#A78BFA]" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" className="text-[#5B21B6] dark:text-[#6D28D9]" />
      </linearGradient>
    </defs>
  );
}

// ── Tier-1 Isometric Studio Primitives ──────────────────────────────────────
function IsoPedestal({ uid, w = 52, d = 52, h = 6 }: { uid: string; w?: number; d?: number; h?: number }) {
  const hw = w;
  const hd = d;
  const top: Pt[] = [iso(-hw, -hd, 0), iso(hw, -hd, 0), iso(hw, hd, 0), iso(-hw, hd, 0)];
  const left: Pt[] = [iso(-hw, hd, 0), iso(hw, hd, 0), iso(hw, hd, -h), iso(-hw, hd, -h)];
  const right: Pt[] = [iso(hw, -hd, 0), iso(hw, hd, 0), iso(hw, hd, -h), iso(hw, -hd, -h)];
  return (
    <g>
      <ellipse cx={OX} cy={OY + 2} rx={w * 1.15} ry={d * 0.62} fill={`url(#${uid}-stage)`} />
      <ellipse cx={OX} cy={OY + h + 8} rx={w * 0.96} ry={d * 0.44} fill={`url(#${uid}-shadow)`} opacity="0.55" />
      <polygon points={pts(left)} className="fill-[#D5DAE2] dark:fill-zinc-800" />
      <polygon points={pts(right)} className="fill-[#C5CBD6] dark:fill-zinc-900" />
      <polygon points={pts(top)} className="fill-[#F6F8FB] dark:fill-zinc-800/95 stroke-white/80 dark:stroke-white/[0.08]" strokeWidth="0.8" />
    </g>
  );
}

function ContactShadow({ uid, cx = OX, cy = OY, rx = 14, ry = 7, opacity = 0.7 }: { uid: string; cx?: number; cy?: number; rx?: number; ry?: number; opacity?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-shadow)`} opacity={opacity} />;
}

function IsoBox({
  x = 0, y = 0, z = 0, wx = 16, wy = 16, hz = 16, p, opacity = 1,
}: {
  x?: number; y?: number; z?: number; wx?: number; wy?: number; hz?: number; p: Palette; opacity?: number;
}) {
  const x0 = x - wx / 2;
  const x1 = x + wx / 2;
  const y0 = y - wy / 2;
  const y1 = y + wy / 2;
  const top: Pt[] = [iso(x0, y0, z + hz), iso(x1, y0, z + hz), iso(x1, y1, z + hz), iso(x0, y1, z + hz)];
  const left: Pt[] = [iso(x0, y1, z + hz), iso(x1, y1, z + hz), iso(x1, y1, z), iso(x0, y1, z)];
  const right: Pt[] = [iso(x1, y0, z + hz), iso(x1, y1, z + hz), iso(x1, y1, z), iso(x1, y0, z)];
  return (
    <g opacity={opacity}>
      <polygon points={pts(left)} className={p.left} />
      <polygon points={pts(right)} className={p.right} />
      <polygon points={pts(top)} className={`${p.top} ${p.rim}`} strokeWidth="0.65" />
    </g>
  );
}

function IsoCyl({
  cx, cy, r, h, topClass, bodyFill, strokeClass, opacity = 1,
}: {
  cx: number; cy: number; r: number; h: number; topClass: string; bodyFill: string; strokeClass?: string; opacity?: number;
}) {
  const ry = r * 0.54;
  return (
    <g opacity={opacity}>
      <path
        d={`M${cx - r},${cy} L${cx - r},${cy - h} A${r},${ry} 0 0,1 ${cx + r},${cy - h} L${cx + r},${cy} A${r},${ry} 0 0,1 ${cx - r},${cy} Z`}
        fill={bodyFill}
        className={strokeClass}
        strokeWidth={strokeClass ? 0.7 : 0}
      />
      <ellipse cx={cx} cy={cy - h} rx={r} ry={ry} className={`${topClass} ${strokeClass ?? ''}`} strokeWidth={strokeClass ? 0.7 : 0} />
    </g>
  );
}

type AccentTone = 'accent' | 'teal' | 'amber' | 'emerald' | 'rose' | 'violet';

const LIQ_TOP_CLASS: Record<AccentTone, string> = {
  accent: 'fill-[#93C5FD]/90 dark:fill-[#A78BFA]/85',
  teal: 'fill-[#5EEAD4]/90 dark:fill-[#2DD4BF]/85',
  amber: 'fill-[#FDE68A]/90 dark:fill-[#FCD34D]/85',
  emerald: 'fill-[#6EE7B7]/90 dark:fill-[#34D399]/85',
  rose: 'fill-[#FDA4AF]/90 dark:fill-[#FB7185]/85',
  violet: 'fill-[#DDD6FE]/90 dark:fill-[#A78BFA]/85',
};

const RIBBON_STROKE_CLASS: Record<AccentTone, string> = {
  accent: 'stroke-[#0071E3] dark:stroke-[#93C5FD]',
  teal: 'stroke-[#0D9488] dark:stroke-[#5EEAD4]',
  amber: 'stroke-[#D97706] dark:stroke-[#FCD34D]',
  emerald: 'stroke-[#059669] dark:stroke-[#6EE7B7]',
  rose: 'stroke-[#E11D48] dark:stroke-[#FDA4AF]',
  violet: 'stroke-[#7C3AED] dark:stroke-[#C4B5FD]',
};

function IsoBeaker({
  uid, cx, cy, r = 16, h = 34, fillPct = 0.58, liqTone = 'accent',
}: {
  uid: string; cx: number; cy: number; r?: number; h?: number; fillPct?: number; liqTone?: AccentTone;
}) {
  const ry = r * 0.45;
  const lh = Math.max(4, h * fillPct);
  const topLiqColor = LIQ_TOP_CLASS[liqTone];
  return (
    <g>
      <ContactShadow uid={uid} cx={cx} cy={cy + 2} rx={r * 1.18} ry={ry * 1.15} opacity={0.65} />
      <IsoCyl cx={cx} cy={cy} r={r * 0.9} h={lh} topClass={topLiqColor} bodyFill={`url(#${uid}-liq-${liqTone})`} />
      <path
        d={`M${cx - r},${cy} L${cx - r},${cy - h} A${r},${ry} 0 0,1 ${cx + r},${cy - h} L${cx + r},${cy} A${r},${ry} 0 0,1 ${cx - r},${cy} Z`}
        fill={`url(#${uid}-glass)`}
        className="stroke-[#94A3B8]/65 dark:stroke-white/25"
        strokeWidth="0.9"
      />
      <ellipse cx={cx} cy={cy - h} rx={r} ry={ry} className="fill-white/35 dark:fill-white/10 stroke-white/80 dark:stroke-white/35" strokeWidth="0.9" />
      <line x1={cx - r * 0.62} y1={cy - h + 4} x2={cx - r * 0.62} y2={cy - 4} className="stroke-white/65 dark:stroke-white/28" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function IsoFlask({
  uid, cx, cy, r = 20, neckH = 18, bodyH = 22, liqTone = 'teal',
}: {
  uid: string; cx: number; cy: number; r?: number; neckH?: number; bodyH?: number; liqTone?: AccentTone;
}) {
  const nw = r * 0.36;
  const ry = r * 0.4;
  const topLiqColor = LIQ_TOP_CLASS[liqTone];
  const ly = cy - bodyH * 0.56;
  const lr = r * 0.64;
  return (
    <g>
      <ContactShadow uid={uid} cx={cx} cy={cy + 2} rx={r * 1.15} ry={ry * 1.15} opacity={0.65} />
      <path
        d={`M${cx - r * 0.92},${cy - 1} L${cx - lr},${ly} A${lr},${lr * 0.36} 0 0,1 ${cx + lr},${ly} L${cx + r * 0.92},${cy - 1} A${r * 0.92},${ry * 0.92} 0 0,1 ${cx - r * 0.92},${cy - 1} Z`}
        fill={`url(#${uid}-liq-${liqTone})`}
      />
      <ellipse cx={cx} cy={ly} rx={lr} ry={lr * 0.34} className={topLiqColor} />
      <path
        d={`M${cx - r},${cy} L${cx - nw},${cy - bodyH} L${cx - nw},${cy - bodyH - neckH} A${nw},${nw * 0.44} 0 0,1 ${cx + nw},${cy - bodyH - neckH} L${cx + nw},${cy - bodyH} L${cx + r},${cy} A${r},${ry} 0 0,1 ${cx - r},${cy} Z`}
        fill={`url(#${uid}-glass)`}
        className="stroke-[#94A3B8]/65 dark:stroke-white/25"
        strokeWidth="0.9"
      />
      <ellipse cx={cx} cy={cy - bodyH - neckH} rx={nw + 1.2} ry={nw * 0.48} className="fill-white/40 dark:fill-white/15 stroke-white/85 dark:stroke-white/35" strokeWidth="0.9" />
      <path d={`M${cx - r * 0.66},${cy - 5} L${cx - nw * 0.68},${cy - bodyH + 2}`} className="stroke-white/65 dark:stroke-white/28" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function Sph({
  cx, cy, r, p, shadowUid, sy, srx,
}: {
  cx: number; cy: number; r: number; p: Palette; shadowUid?: string; sy?: number; srx?: number;
}) {
  return (
    <g>
      {shadowUid && sy !== undefined && (
        <ContactShadow uid={shadowUid} cx={cx} cy={sy} rx={srx ?? r * 1.1} ry={(srx ?? r * 1.1) * 0.46} opacity={0.55} />
      )}
      <circle cx={cx} cy={cy} r={r} fill={p.sph} />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.34} rx={r * 0.28} ry={r * 0.16} transform={`rotate(-28 ${cx - r * 0.3} ${cy - r * 0.34})`} className="fill-white/55 dark:fill-white/35" />
    </g>
  );
}

function Bond({ a, b, width = 3.2, double = false }: { a: Pt; b: Pt; width?: number; double?: boolean }) {
  if (!double) {
    return (
      <g>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="stroke-[#64748B] dark:stroke-[#A1A1AA]" strokeWidth={width} strokeLinecap="round" />
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="stroke-white/45 dark:stroke-white/20" strokeWidth={Math.max(1, width * 0.34)} strokeLinecap="round" />
      </g>
    );
  }
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ox = (-dy / len) * 2.5;
  const oy = (dx / len) * 2.5;
  return (
    <g>
      <line x1={a[0] + ox} y1={a[1] + oy} x2={b[0] + ox} y2={b[1] + oy} className="stroke-[#64748B] dark:stroke-[#A1A1AA]" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={a[0] - ox} y1={a[1] - oy} x2={b[0] - ox} y2={b[1] - oy} className="stroke-[#64748B] dark:stroke-[#A1A1AA]" strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function IsoArrow({ a, b, p, width = 2.4 }: { a: Pt; b: Pt; p: Palette; width?: number }) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const hl = 7;
  const h1: Pt = [b[0] - hl * Math.cos(ang - 0.48), b[1] - hl * Math.sin(ang - 0.48)];
  const h2: Pt = [b[0] - hl * Math.cos(ang + 0.48), b[1] - hl * Math.sin(ang + 0.48)];
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className={p.stroke} strokeWidth={width} strokeLinecap="round" />
      <polygon points={pts([b, h1, h2])} className={p.dot} />
    </g>
  );
}

function IsoRibbon({
  uid, values, zScale = 1, depth = 16, tone = 'accent', closed = true, xSpan = 42, yOff = 0,
}: {
  uid: string; values: number[]; zScale?: number; depth?: number; tone?: AccentTone; closed?: boolean; xSpan?: number; yOff?: number;
}) {
  const n = values.length;
  const frontTop: Pt[] = values.map((v, i) => iso(-xSpan + (i / (n - 1)) * (xSpan * 2), yOff + depth / 2, v * zScale));
  const backTop: Pt[] = values.map((v, i) => iso(-xSpan + (i / (n - 1)) * (xSpan * 2), yOff - depth / 2, v * zScale));
  const frontBot: Pt[] = values.map((_, i) => iso(-xSpan + (i / (n - 1)) * (xSpan * 2), yOff + depth / 2, 0));
  const topRibbon = [...frontTop, ...backTop.slice().reverse()];
  const wallPath = [...frontTop, ...frontBot.slice().reverse()];
  const strokeCls = RIBBON_STROKE_CLASS[tone];
  return (
    <g>
      {closed && <path d={pathFromPts(wallPath, true)} fill={`url(#${uid}-plane-${tone})`} opacity="0.62" />}
      <path d={pathFromPts(topRibbon, true)} fill={`url(#${uid}-plane-${tone})`} opacity="0.92" />
      <path d={pathFromPts(frontTop)} fill="none" className={strokeCls} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathFromPts(backTop)} fill="none" className="stroke-white/55 dark:stroke-white/25" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

// ── Tier-2 Specific Isometric Compositions (all 105 chapters) ───────────────
function renderSpecificIso(
  id: string,
  uid: string,
  pal: Record<Tone, Palette>
): ReactNode | null {
  switch (id) {
    // ── 9701 Chemistry ──────────────────────────────────────────────────────
    case '9701-1': // Atomic structure
      return (
        <>
          <IsoPedestal uid={uid} w={48} d={48} />
          <ContactShadow uid={uid} cx={120} cy={74} rx={22} ry={10} opacity={0.55} />
          <ellipse cx={120} cy={46} rx={42} ry={14} transform="rotate(-26 120 46)" fill="none" className={pal.accent.stroke} strokeWidth="1.6" />
          <ellipse cx={120} cy={46} rx={42} ry={14} transform="rotate(26 120 46)" fill="none" className={pal.teal.stroke} strokeWidth="1.4" />
          <ellipse cx={120} cy={46} rx={28} ry={11} transform="rotate(86 120 46)" fill="none" className="stroke-[#94A3B8]/55 dark:stroke-white/25" strokeWidth="1.1" strokeDasharray="3 3" />
          <Sph cx={116} cy={44} r={7} p={pal.rose} />
          <Sph cx={124} cy={48} r={6.5} p={pal.accent} />
          <Sph cx={121} cy={41} r={6} p={pal.slate} />
          <Sph cx={157} cy={29} r={3.8} p={pal.teal} />
          <Sph cx={83} cy={31} r={3.4} p={pal.amber} />
        </>
      );
    case '9701-2': // Stoichiometry
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <IsoFlask uid={uid} cx={92} cy={76} r={19} bodyH={22} neckH={18} liqTone="accent" />
          <IsoBox x={22} y={8} z={0} wx={16} wy={16} hz={16} p={pal.amber} />
          <IsoBox x={22} y={8} z={16} wx={11} wy={11} hz={11} p={pal.teal} />
          <Sph cx={148} cy={36} r={5} p={pal.rose} />
        </>
      );
    case '9701-3': // Chemical bonding
      return (
        <>
          <IsoPedestal uid={uid} w={50} d={46} />
          <Bond a={iso(-24, 14, 14)} b={iso(0, 0, 28)} double />
          <Bond a={iso(0, 0, 28)} b={iso(24, -10, 14)} />
          <Bond a={iso(0, 0, 28)} b={iso(4, 18, 44)} />
          <Sph cx={iso(-24, 14, 14)[0]} cy={iso(-24, 14, 14)[1]} r={9.5} p={pal.teal} shadowUid={uid} sy={80} />
          <Sph cx={iso(0, 0, 28)[0]} cy={iso(0, 0, 28)[1]} r={11.5} p={pal.accent} shadowUid={uid} sy={76} />
          <Sph cx={iso(24, -10, 14)[0]} cy={iso(24, -10, 14)[1]} r={9} p={pal.amber} shadowUid={uid} sy={73} />
          <Sph cx={iso(4, 18, 44)[0]} cy={iso(4, 18, 44)[1]} r={6.5} p={pal.slate} />
        </>
      );
    case '9701-4': // States of matter
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={42} />
          <IsoBox x={-32} y={0} z={0} wx={22} wy={22} hz={28} p={pal.glass} opacity={0.85} />
          {[-6, 0, 6].map((ix) => [-5, 5].map((iy) => <Sph key={`s${ix}${iy}`} cx={iso(-32 + ix, iy, 6)[0]} cy={iso(-32 + ix, iy, 6)[1]} r={3.2} p={pal.accent} />))}
          <IsoBox x={0} y={0} z={0} wx={22} wy={22} hz={28} p={pal.glass} opacity={0.85} />
          {[[-5, 2, 7], [4, 4, 8], [-2, -5, 11], [6, -3, 14], [0, 2, 16]].map(([ix, iy, iz], k) => <Sph key={k} cx={iso(ix, iy, iz)[0]} cy={iso(ix, iy, iz)[1]} r={3.2} p={pal.teal} />)}
          <IsoBox x={32} y={0} z={0} wx={22} wy={22} hz={28} p={pal.glass} opacity={0.85} />
          {[[26, -5, 8], [38, 4, 15], [30, 6, 22], [36, -6, 25]].map(([ix, iy, iz], k) => <Sph key={k} cx={iso(ix, iy, iz)[0]} cy={iso(ix, iy, iz)[1]} r={3} p={pal.amber} />)}
        </>
      );
    case '9701-5': // Chemical energetics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={46} />
          <IsoRibbon uid={uid} values={[22, 22, 40, 48, 30, 12, 12]} zScale={1} depth={18} tone="accent" xSpan={42} />
          <Sph cx={iso(-22, 4, 22)[0]} cy={iso(-22, 4, 22)[1]} r={4.5} p={pal.teal} />
          <Sph cx={iso(-1, 4, 48)[0]} cy={iso(-1, 4, 48)[1]} r={4.5} p={pal.amber} />
          <Sph cx={iso(28, 4, 12)[0]} cy={iso(28, 4, 12)[1]} r={4.5} p={pal.emerald} />
        </>
      );
    case '9701-6': // Electrochemistry
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoBeaker uid={uid} cx={88} cy={78} r={16} h={32} fillPct={0.62} liqTone="accent" />
          <IsoBeaker uid={uid} cx={152} cy={78} r={16} h={32} fillPct={0.62} liqTone="teal" />
          <rect x={85} y={32} width={5} height={38} rx={1.5} className="fill-[#B45309] dark:fill-[#F59E0B]" />
          <rect x={150} y={32} width={5} height={38} rx={1.5} className="fill-[#64748B] dark:fill-[#CBD5E1]" />
          <path d="M98,60 L98,38 Q120,26 142,38 L142,60" fill="none" className="stroke-[#F59E0B] dark:stroke-[#FCD34D]" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M87,32 L87,18 L153,18 L153,32" fill="none" className={pal.accent.stroke} strokeWidth="1.8" />
          <Sph cx={120} cy={18} r={6.5} p={pal.slate} />
        </>
      );
    case '9701-7': // Equilibria
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={44} />
          <IsoBeaker uid={uid} cx={95} cy={76} r={15} h={36} fillPct={0.5} liqTone="accent" />
          <IsoBeaker uid={uid} cx={145} cy={76} r={15} h={36} fillPct={0.5} liqTone="emerald" />
          <IsoArrow a={[110, 48]} b={[130, 48]} p={pal.accent} width={2.1} />
          <IsoArrow a={[130, 58]} b={[110, 58]} p={pal.emerald} width={2.1} />
        </>
      );
    case '9701-8': // Reaction kinetics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[2, 18, 46, 36, 20, 10, 4, 2]} zScale={1} depth={14} yOff={8} tone="accent" xSpan={42} />
          <IsoRibbon uid={uid} values={[2, 12, 30, 32, 22, 13, 6, 3]} zScale={1} depth={12} yOff={-8} tone="amber" xSpan={42} />
        </>
      );
    case '9701-9': // Chemical periodicity
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[-30, -15, 0, 15, 30].map((x, i) => (
            <IsoBox key={x} x={x} y={6} z={0} wx={11} wy={13} hz={[16, 28, 22, 36, 44][i]} p={i % 2 === 0 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case '9701-10': // Group 2
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={44} />
          {[14, 22, 32, 42].map((h, i) => (
            <IsoCyl key={h} cx={82 + i * 24} cy={78} r={8.5} h={h} topClass={i === 3 ? pal.teal.top : pal.amber.top} bodyFill={`url(#${uid}-${i === 3 ? 'liq-teal' : 'liq-amber'})`} />
          ))}
        </>
      );
    case '9701-11': // Group 17
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBeaker uid={uid} cx={82} cy={78} r={12} h={28} fillPct={0.75} liqTone="amber" />
          <IsoBeaker uid={uid} cx={120} cy={78} r={13} h={34} fillPct={0.72} liqTone="teal" />
          <IsoBeaker uid={uid} cx={158} cy={78} r={14} h={40} fillPct={0.7} liqTone="accent" />
        </>
      );
    case '9701-12': // Nitrogen & sulfur
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <Bond a={iso(-18, 6, 26)} b={iso(18, -6, 26)} double />
          <line x1={iso(-18, 6, 26)[0]} y1={iso(-18, 6, 26)[1] - 4.5} x2={iso(18, -6, 26)[0]} y2={iso(18, -6, 26)[1] - 4.5} className="stroke-[#64748B] dark:stroke-[#A1A1AA]" strokeWidth="2.1" strokeLinecap="round" />
          <Sph cx={iso(-18, 6, 26)[0]} cy={iso(-18, 6, 26)[1]} r={11} p={pal.accent} shadowUid={uid} sy={77} />
          <Sph cx={iso(18, -6, 26)[0]} cy={iso(18, -6, 26)[1]} r={11} p={pal.amber} shadowUid={uid} sy={72} />
        </>
      );
    case '9701-13': // Intro AS organic
    case '9701-14': // Hydrocarbons
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[0, 1, 2, 3, 4].map((i) => {
            const p1 = iso(-34 + i * 16, i % 2 === 0 ? 8 : -8, i % 2 === 0 ? 18 : 30);
            const p2 = iso(-34 + (i + 1) * 16, (i + 1) % 2 === 0 ? 8 : -8, (i + 1) % 2 === 0 ? 18 : 30);
            return <Bond key={`b${i}`} a={p1} b={p2} double={id === '9701-14' && i === 2} />;
          })}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const pt = iso(-34 + i * 16, i % 2 === 0 ? 8 : -8, i % 2 === 0 ? 18 : 30);
            return <Sph key={`c${i}`} cx={pt[0]} cy={pt[1]} r={6.8} p={id === '9701-14' && (i === 2 || i === 3) ? pal.teal : pal.accent} shadowUid={uid} sy={76} srx={6.5} />;
          })}
        </>
      );
    case '9701-15': // Halogen compounds
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <Bond a={iso(-14, 4, 24)} b={iso(14, -4, 24)} />
          <Bond a={iso(-14, 4, 24)} b={iso(-22, -8, 42)} />
          <Sph cx={iso(-14, 4, 24)[0]} cy={iso(-14, 4, 24)[1]} r={10} p={pal.slate} shadowUid={uid} sy={76} />
          <Sph cx={iso(14, -4, 24)[0]} cy={iso(14, -4, 24)[1]} r={12} p={pal.emerald} shadowUid={uid} sy={72} />
          <Sph cx={iso(-22, -8, 42)[0]} cy={iso(-22, -8, 42)[1]} r={5.5} p={pal.accent} />
          <IsoArrow a={iso(-38, 12, 22)} b={iso(-24, 6, 23)} p={pal.rose} width={2.2} />
        </>
      );
    case '9701-16': // Hydroxy compounds
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <IsoFlask uid={uid} cx={102} cy={78} r={18} bodyH={20} neckH={18} liqTone="teal" />
          <Bond a={[132, 42]} b={[148, 30]} />
          <Bond a={[148, 30]} b={[164, 42]} />
          <Sph cx={148} cy={30} r={9} p={pal.rose} />
          <Sph cx={132} cy={42} r={6} p={pal.slate} />
          <Sph cx={164} cy={42} r={5} p={pal.amber} />
        </>
      );
    case '9701-17': // Carbonyl compounds
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <Bond a={iso(-22, 10, 14)} b={iso(0, 0, 22)} />
          <Bond a={iso(22, 10, 14)} b={iso(0, 0, 22)} />
          <Bond a={iso(0, 0, 22)} b={iso(0, 0, 48)} double />
          <Sph cx={iso(-22, 10, 14)[0]} cy={iso(-22, 10, 14)[1]} r={7} p={pal.teal} shadowUid={uid} sy={78} />
          <Sph cx={iso(22, 10, 14)[0]} cy={iso(22, 10, 14)[1]} r={7} p={pal.teal} shadowUid={uid} sy={78} />
          <Sph cx={iso(0, 0, 22)[0]} cy={iso(0, 0, 22)[1]} r={9.5} p={pal.slate} shadowUid={uid} sy={76} />
          <Sph cx={iso(0, 0, 48)[0]} cy={iso(0, 0, 48)[1]} r={10.5} p={pal.rose} />
        </>
      );
    case '9701-18': // Carboxylic acids
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={44} />
          <Bond a={[88, 52]} b={[110, 36]} double />
          <Bond a={[88, 52]} b={[110, 68]} />
          <Bond a={[152, 52]} b={[130, 36]} />
          <Bond a={[152, 52]} b={[130, 68]} double />
          <line x1={112} y1={36} x2={128} y2={36} className={pal.amber.stroke} strokeWidth="1.6" strokeDasharray="3 2" />
          <line x1={112} y1={68} x2={128} y2={68} className={pal.amber.stroke} strokeWidth="1.6" strokeDasharray="3 2" />
          <Sph cx={88} cy={52} r={8.5} p={pal.slate} />
          <Sph cx={152} cy={52} r={8.5} p={pal.slate} />
          <Sph cx={110} cy={36} r={6.5} p={pal.rose} />
          <Sph cx={130} cy={36} r={6.5} p={pal.rose} />
          <Sph cx={110} cy={68} r={6.5} p={pal.rose} />
          <Sph cx={130} cy={68} r={6.5} p={pal.rose} />
        </>
      );
    case '9701-19': // Nitrogen compounds
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <ellipse cx={120} cy={28} rx={7} ry={13} className="fill-[#60A5FA]/32 dark:fill-[#93C5FD]/30 stroke-[#2563EB]/45 dark:stroke-[#93C5FD]/45" strokeWidth="1" />
          <Bond a={iso(0, 0, 30)} b={iso(-22, 12, 12)} />
          <Bond a={iso(0, 0, 30)} b={iso(22, 8, 12)} />
          <Bond a={iso(0, 0, 30)} b={iso(0, -20, 12)} />
          <Sph cx={iso(0, 0, 30)[0]} cy={iso(0, 0, 30)[1]} r={10.5} p={pal.accent} />
          <Sph cx={iso(-22, 12, 12)[0]} cy={iso(-22, 12, 12)[1]} r={6.5} p={pal.teal} shadowUid={uid} sy={80} />
          <Sph cx={iso(22, 8, 12)[0]} cy={iso(22, 8, 12)[1]} r={6.5} p={pal.teal} shadowUid={uid} sy={78} />
          <Sph cx={iso(0, -20, 12)[0]} cy={iso(0, -20, 12)[1]} r={6} p={pal.slate} />
        </>
      );
    case '9701-20': // Polymerisation
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[-30, -10, 10, 30].map((x, i) => (
            <IsoBox key={x} x={x} y={i % 2 === 0 ? -4 : 4} z={10 + (i % 2) * 8} wx={16} wy={14} hz={12} p={i % 2 === 0 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case '9701-21': // Organic synthesis
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoFlask uid={uid} cx={98} cy={78} r={18} bodyH={19} neckH={24} liqTone="amber" />
          <line x1={104} y1={36} x2={144} y2={52} className="stroke-[#94A3B8] dark:stroke-zinc-400" strokeWidth="6" strokeLinecap="round" />
          <line x1={104} y1={36} x2={144} y2={52} className="stroke-white/60 dark:stroke-white/25" strokeWidth="2.4" strokeLinecap="round" />
          <IsoBeaker uid={uid} cx={150} cy={78} r={13} h={24} fillPct={0.45} liqTone="teal" />
        </>
      );
    case '9701-22': // Analytical techniques (IR & Mass Spec)
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={42} />
          {[14, 34, 22, 46, 18, 38, 26].map((h, i) => (
            <IsoBox key={i} x={-36 + i * 12} y={2} z={0} wx={7} wy={10} hz={h} p={i === 3 || i === 5 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case '9701-23': // A2 Chemical energetics (Lattice/Entropy)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-22} y={4} z={0} wx={26} wy={22} hz={8} p={pal.violet} />
          <IsoBox x={-22} y={4} z={32} wx={24} wy={20} hz={7} p={pal.teal} />
          <IsoBox x={22} y={-4} z={18} wx={24} wy={20} hz={7} p={pal.amber} />
          <IsoArrow a={iso(-22, 4, 9)} b={iso(-22, 4, 31)} p={pal.emerald} width={2} />
          <IsoArrow a={iso(22, -4, 17)} b={iso(22, -4, 4)} p={pal.rose} width={2} />
        </>
      );
    case '9701-24': // A2 Electrochemistry (E° cell)
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoBeaker uid={uid} cx={88} cy={78} r={16} h={36} fillPct={0.7} liqTone="accent" />
          <IsoBeaker uid={uid} cx={152} cy={78} r={16} h={36} fillPct={0.7} liqTone="amber" />
          <IsoCyl cx={120} cy={38} r={10} h={6} topClass={pal.slate.top} bodyFill={`url(#${uid}-glass)`} />
          <path d="M88,42 L88,20 L152,20 L152,42" fill="none" className={pal.accent.stroke} strokeWidth="2.1" />
          <Sph cx={120} cy={20} r={5.5} p={pal.amber} />
        </>
      );
    case '9701-25': // A2 Equilibria (Kp, Ksp, Buffers)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[10, 11, 14, 38, 42, 43]} zScale={1} depth={14} tone="accent" xSpan={36} yOff={6} />
          <IsoCyl cx={80} cy={52} r={5.5} h={36} topClass={pal.glass.top} bodyFill={`url(#${uid}-glass)`} />
          <IsoFlask uid={uid} cx={80} cy={78} r={12} bodyH={12} neckH={8} liqTone="teal" />
        </>
      );
    case '9701-26': // A2 Reaction kinetics (Rate equations)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-26} y={-8} z={0} wx={18} wy={18} hz={12} p={pal.slate} />
          <IsoBox x={-4} y={0} z={0} wx={18} wy={18} hz={24} p={pal.accent} />
          <IsoBox x={18} y={8} z={0} wx={18} wy={18} hz={40} p={pal.teal} />
          <Sph cx={iso(-26, -8, 17)[0]} cy={iso(-26, -8, 17)[1]} r={4.5} p={pal.amber} />
          <Sph cx={iso(-4, 0, 29)[0]} cy={iso(-4, 0, 29)[1]} r={5.2} p={pal.rose} />
          <Sph cx={iso(18, 8, 45)[0]} cy={iso(18, 8, 45)[1]} r={5.8} p={pal.emerald} />
        </>
      );
    case '9701-27': // A2 Group 2 thermal stability
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={44} />
          <IsoCyl cx={120} cy={78} r={22} h={10} topClass={pal.amber.top} bodyFill={`url(#${uid}-liq-amber)`} />
          <IsoBeaker uid={uid} cx={120} cy={68} r={13} h={34} fillPct={0.42} liqTone="accent" />
          <Sph cx={116} cy={22} r={4.5} p={pal.slate} />
          <Sph cx={126} cy={14} r={3.6} p={pal.slate} />
        </>
      );
    case '9701-28': // Transition elements (octahedral complex)
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <Bond a={iso(-26, 0, 26)} b={iso(26, 0, 26)} />
          <Bond a={iso(0, -26, 26)} b={iso(0, 26, 26)} />
          <Bond a={iso(0, 0, 2)} b={iso(0, 0, 50)} />
          <Sph cx={iso(0, -26, 26)[0]} cy={iso(0, -26, 26)[1]} r={6} p={pal.teal} />
          <Sph cx={iso(-26, 0, 26)[0]} cy={iso(-26, 0, 26)[1]} r={6} p={pal.teal} />
          <Sph cx={iso(0, 0, 26)[0]} cy={iso(0, 0, 26)[1]} r={11.5} p={pal.violet} shadowUid={uid} sy={77} />
          <Sph cx={iso(26, 0, 26)[0]} cy={iso(26, 0, 26)[1]} r={6} p={pal.amber} />
          <Sph cx={iso(0, 26, 26)[0]} cy={iso(0, 26, 26)[1]} r={6} p={pal.amber} />
          <Sph cx={iso(0, 0, 50)[0]} cy={iso(0, 0, 50)[1]} r={6} p={pal.teal} />
        </>
      );
    case '9701-29': // Intro A2 organic (chirality mirror)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <polygon points={pts([iso(0, -26, 0), iso(0, 26, 0), iso(0, 26, 48), iso(0, -26, 48)])} fill={`url(#${uid}-plane-accent)`} className="stroke-white/65 dark:stroke-white/30" strokeWidth="1" />
          <Sph cx={88} cy={52} r={8.5} p={pal.violet} shadowUid={uid} sy={76} />
          <Sph cx={74} cy={40} r={4.8} p={pal.amber} />
          <Sph cx={152} cy={52} r={8.5} p={pal.violet} shadowUid={uid} sy={76} />
          <Sph cx={166} cy={40} r={4.8} p={pal.amber} />
        </>
      );
    case '9701-30': // Arenes (benzene slab + pi ring)
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <ellipse cx={120} cy={42} rx={24} ry={12} fill="none" className={pal.violet.stroke} strokeWidth="2.8" opacity="0.65" />
          <polygon points={pts([0, 1, 2, 3, 4, 5].map((i) => iso(Math.cos((i * Math.PI) / 3) * 26, Math.sin((i * Math.PI) / 3) * 26, 18)))} className={`${pal.accent.top} ${pal.accent.rim}`} strokeWidth="1" />
          <ellipse cx={120} cy={58} rx={14} ry={7.5} fill="none" className="stroke-white/80 dark:stroke-white/40" strokeWidth="2" />
          <ellipse cx={120} cy={70} rx={24} ry={12} fill="none" className={pal.teal.stroke} strokeWidth="2.2" opacity="0.55" />
        </>
      );
    case '9701-31': // Acyl chlorides
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <Bond a={iso(-24, 10, 16)} b={iso(0, 0, 24)} />
          <Bond a={iso(0, 0, 24)} b={iso(22, 8, 16)} />
          <Bond a={iso(0, 0, 24)} b={iso(0, 0, 48)} double />
          <Sph cx={iso(-24, 10, 16)[0]} cy={iso(-24, 10, 16)[1]} r={7} p={pal.slate} />
          <Sph cx={iso(0, 0, 24)[0]} cy={iso(0, 0, 24)[1]} r={9.5} p={pal.accent} />
          <Sph cx={iso(22, 8, 16)[0]} cy={iso(22, 8, 16)[1]} r={11.5} p={pal.emerald} shadowUid={uid} sy={76} />
          <Sph cx={iso(0, 0, 48)[0]} cy={iso(0, 0, 48)[1]} r={8.5} p={pal.rose} />
        </>
      );
    case '9701-32': // Phenols
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <polygon points={pts([0, 1, 2, 3, 4, 5].map((i) => iso(Math.cos((i * Math.PI) / 3) * 23 - 8, Math.sin((i * Math.PI) / 3) * 23, 18)))} className={`${pal.violet.top} ${pal.violet.rim}`} strokeWidth="1" />
          <Bond a={iso(15, 0, 18)} b={iso(30, -8, 28)} />
          <Sph cx={iso(30, -8, 28)[0]} cy={iso(30, -8, 28)[1]} r={9.5} p={pal.rose} shadowUid={uid} sy={74} />
          <Sph cx={iso(40, -14, 38)[0]} cy={iso(40, -14, 38)[1]} r={5.5} p={pal.slate} />
        </>
      );
    case '9701-33': // A2 Carboxylic acids (pKa)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-26} y={4} z={0} wx={18} wy={18} hz={16} p={pal.slate} />
          <IsoBox x={0} y={0} z={0} wx={18} wy={18} hz={30} p={pal.accent} />
          <IsoBox x={26} y={-4} z={0} wx={18} wy={18} hz={44} p={pal.rose} />
          <Sph cx={iso(26, -4, 50)[0]} cy={iso(26, -4, 50)[1]} r={5} p={pal.amber} />
        </>
      );
    case '9701-34': // Amines, amides & amino acids
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <Bond a={[80, 56]} b={[120, 42]} />
          <Bond a={[120, 42]} b={[160, 56]} />
          <Sph cx={80} cy={56} r={9.5} p={pal.accent} shadowUid={uid} sy={78} />
          <Sph cx={120} cy={42} r={10.5} p={pal.slate} shadowUid={uid} sy={76} />
          <Sph cx={160} cy={56} r={9.5} p={pal.rose} shadowUid={uid} sy={78} />
          <Sph cx={120} cy={22} r={5.5} p={pal.emerald} />
        </>
      );
    case '9701-35': // Condensation polymerisation
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={42} />
          {[-34, -17, 0, 17, 34].map((x, i) => (
            <IsoBox key={x} x={x} y={0} z={12} wx={13} wy={16} hz={14} p={i % 2 === 0 ? pal.violet : pal.amber} />
          ))}
        </>
      );
    case '9701-36': // A2 Organic synthesis
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoFlask uid={uid} cx={82} cy={78} r={14} bodyH={16} neckH={14} liqTone="accent" />
          <IsoCyl cx={120} cy={78} r={10} h={42} topClass={pal.violet.top} bodyFill={`url(#${uid}-glass)`} />
          <IsoFlask uid={uid} cx={158} cy={78} r={14} bodyH={16} neckH={14} liqTone="teal" />
        </>
      );
    case '9701-37': // NMR & Chromatography
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoBox x={-32} y={0} z={0} wx={18} wy={4} hz={44} p={pal.slate} />
          <Sph cx={iso(-32, 2, 14)[0]} cy={iso(-32, 2, 14)[1]} r={3.6} p={pal.rose} />
          <Sph cx={iso(-32, 2, 30)[0]} cy={iso(-32, 2, 30)[1]} r={3.8} p={pal.teal} />
          {[14, 34, 24, 14, 42, 46, 30].map((h, i) => (
            <IsoBox key={i} x={-6 + i * 7.5} y={4} z={0} wx={4.5} wy={8} hz={h} p={i >= 4 ? pal.accent : pal.teal} />
          ))}
        </>
      );

    // ── 9702 Physics ────────────────────────────────────────────────────────
    case '9702-1': // Physical quantities & units
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <IsoArrow a={iso(-14, 12, 2)} b={iso(34, 12, 2)} p={pal.slate} width={2} />
          <IsoArrow a={iso(-14, 12, 2)} b={iso(-14, -30, 2)} p={pal.slate} width={2} />
          <IsoArrow a={iso(-14, 12, 2)} b={iso(-14, 12, 48)} p={pal.slate} width={2} />
          <IsoArrow a={iso(-14, 12, 2)} b={iso(22, -16, 40)} p={pal.accent} width={3} />
          <Sph cx={iso(22, -16, 40)[0]} cy={iso(22, -16, 40)[1]} r={4.5} p={pal.amber} />
        </>
      );
    case '9702-2': // Kinematics
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[2, 22, 36, 42, 38, 24, 4]} zScale={1} depth={12} tone="accent" xSpan={42} closed={false} />
          {[[ -34, 6], [-18, 28], [0, 42], [20, 34], [38, 8]].map(([x, z], i) => (
            <Sph key={i} cx={iso(x, 0, z)[0]} cy={iso(x, 0, z)[1]} r={4.6} p={i === 2 ? pal.amber : pal.teal} />
          ))}
        </>
      );
    case '9702-3': // Dynamics
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={40} />
          <IsoBox x={0} y={0} z={0} wx={86} wy={18} hz={5} p={pal.slate} />
          <Sph cx={94} cy={56} r={13} p={pal.accent} shadowUid={uid} sy={72} />
          <Sph cx={146} cy={56} r={13} p={pal.teal} shadowUid={uid} sy={72} />
          <IsoArrow a={[74, 34]} b={[108, 34]} p={pal.amber} width={2.4} />
          <IsoArrow a={[166, 34]} b={[132, 34]} p={pal.rose} width={2.4} />
        </>
      );
    case '9702-4': // Forces, density & pressure
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <polygon points={pts([iso(-10, 0, 0), iso(10, 0, 0), iso(0, 0, 18)])} className={pal.slate.left} />
          <IsoBox x={0} y={0} z={18} wx={78} wy={12} hz={5} p={pal.accent} />
          <IsoBox x={-28} y={0} z={23} wx={15} wy={12} hz={16} p={pal.amber} />
          <IsoBox x={28} y={0} z={23} wx={15} wy={12} hz={11} p={pal.emerald} />
        </>
      );
    case '9702-5': // Work, energy & power
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-28} y={0} z={0} wx={18} wy={22} hz={44} p={pal.accent} />
          <IsoBox x={0} y={0} z={0} wx={18} wy={22} hz={28} p={pal.emerald} />
          <IsoBox x={28} y={0} z={0} wx={18} wy={22} hz={14} p={pal.amber} />
        </>
      );
    case '9702-6': // Deformation of solids
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <IsoBox x={0} y={0} z={52} wx={36} wy={14} hz={5} p={pal.slate} />
          <path d="M120,24 L110,30 L130,36 L110,42 L130,48 L110,54 L120,58" fill="none" className={pal.accent.stroke} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <IsoBox x={0} y={0} z={4} wx={20} wy={18} hz={16} p={pal.amber} />
        </>
      );
    case '9702-7': // Waves
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[22, 44, 24, 4, 22, 44, 22, 6, 22]} zScale={0.95} depth={20} tone="teal" xSpan={44} />
        </>
      );
    case '9702-8': // Superposition
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[22, 40, 22, 4, 22, 40, 22]} zScale={1} depth={14} yOff={7} tone="accent" xSpan={42} closed={false} />
          <IsoRibbon uid={uid} values={[22, 4, 22, 40, 22, 4, 22]} zScale={1} depth={14} yOff={-7} tone="amber" xSpan={42} closed={false} />
          {[-42, -14, 14, 42].map((x) => <Sph key={x} cx={iso(x, 0, 22)[0]} cy={iso(x, 0, 22)[1]} r={3.6} p={pal.rose} />)}
        </>
      );
    case '9702-9': // Electricity
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={0} y={0} z={12} wx={68} wy={18} hz={12} p={pal.glass} />
          {[-22, -8, 8, 22].map((x) => <Sph key={x} cx={iso(x, 2, 18)[0]} cy={iso(x, 2, 18)[1]} r={4.2} p={pal.amber} />)}
          <IsoArrow a={iso(-30, 0, 32)} b={iso(30, 0, 32)} p={pal.accent} width={2.4} />
        </>
      );
    case '9702-10': // D.C. circuits
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoBox x={0} y={0} z={0} wx={76} wy={42} hz={4} p={pal.emerald} opacity={0.85} />
          <IsoBox x={-18} y={-8} z={4} wx={20} wy={10} hz={10} p={pal.accent} />
          <IsoBox x={18} y={8} z={4} wx={20} wy={10} hz={10} p={pal.amber} />
          <IsoCyl cx={82} cy={72} r={8} h={16} topClass={pal.slate.top} bodyFill={`url(#${uid}-sph-slate)`} />
        </>
      );
    case '9702-11': // Particle physics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <Sph cx={142} cy={52} r={14} p={pal.violet} shadowUid={uid} sy={76} />
          <path d="M56,36 Q134,36 168,18" fill="none" className={pal.accent.stroke} strokeWidth="2.1" />
          <path d="M56,52 Q114,52 106,20" fill="none" className={pal.amber.stroke} strokeWidth="2.3" />
          <path d="M56,68 Q134,68 168,86" fill="none" className={pal.teal.stroke} strokeWidth="2.1" />
          <Sph cx={66} cy={52} r={4} p={pal.rose} />
        </>
      );
    case '9702-12': // Motion in a circle
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <ellipse cx={120} cy={50} rx={42} ry={20} fill="none" className="stroke-[#94A3B8]/60 dark:stroke-white/25" strokeWidth="1.6" strokeDasharray="4 3" />
          <Sph cx={120} cy={50} r={5.5} p={pal.slate} shadowUid={uid} sy={74} />
          <Sph cx={161} cy={47} r={7.5} p={pal.accent} shadowUid={uid} sy={72} />
          <IsoArrow a={[154, 48]} b={[128, 50]} p={pal.amber} width={2.4} />
        </>
      );
    case '9702-13': // Gravitational fields
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={46} />
          <ellipse cx={120} cy={62} rx={48} ry={22} fill="none" className={pal.violet.stroke} strokeWidth="1.2" opacity="0.45" />
          <ellipse cx={120} cy={66} rx={34} ry={15} fill="none" className={pal.violet.stroke} strokeWidth="1.4" opacity="0.65" />
          <Sph cx={120} cy={44} r={16} p={pal.accent} shadowUid={uid} sy={76} srx={20} />
          <Sph cx={164} cy={38} r={4.5} p={pal.amber} />
        </>
      );
    case '9702-14': // Temperature
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-26} y={0} z={0} wx={26} wy={26} hz={28} p={pal.rose} />
          <IsoBox x={26} y={0} z={0} wx={26} wy={26} hz={28} p={pal.accent} />
          <IsoArrow a={iso(-12, 0, 18)} b={iso(12, 0, 18)} p={pal.amber} width={2.8} />
        </>
      );
    case '9702-15': // Ideal gases
      return (
        <>
          <IsoPedestal uid={uid} w={52} d={46} />
          <IsoBox x={0} y={0} z={0} wx={44} wy={40} hz={44} p={pal.glass} opacity={0.85} />
          <IsoBox x={0} y={0} z={34} wx={42} wy={38} hz={5} p={pal.slate} />
          {[[-12, -6, 12], [10, 8, 16], [0, -10, 24], [-10, 10, 26], [14, -6, 8]].map(([x, y, z], i) => (
            <Sph key={i} cx={iso(x, y, z)[0]} cy={iso(x, y, z)[1]} r={4.4} p={i % 2 === 0 ? pal.amber : pal.teal} />
          ))}
        </>
      );
    case '9702-16': // Thermodynamics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[10, 10, 42, 34, 24, 18, 10]} zScale={1} depth={18} tone="rose" xSpan={36} />
        </>
      );
    case '9702-17': // Oscillations
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[22, 46, 22, 4, 22, 36, 22, 12, 22]} zScale={0.95} depth={12} tone="violet" xSpan={42} closed={false} />
          <Sph cx={iso(-21, 0, 42)[0]} cy={iso(-21, 0, 42)[1]} r={6} p={pal.amber} />
        </>
      );
    case '9702-18': // Electric fields
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={0} y={0} z={0} wx={66} wy={26} hz={6} p={pal.accent} />
          <IsoBox x={0} y={0} z={40} wx={66} wy={26} hz={6} p={pal.rose} />
          {[-20, 0, 20].map((x) => <IsoArrow key={x} a={iso(x, 0, 38)} b={iso(x, 0, 10)} p={pal.amber} width={2.1} />)}
        </>
      );
    case '9702-19': // Capacitance
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[44, 28, 16, 10, 6, 4]} zScale={1} depth={16} tone="accent" xSpan={38} />
          <IsoBox x={-26} y={-8} z={0} wx={12} wy={24} hz={34} p={pal.slate} opacity={0.85} />
        </>
      );
    case '9702-20': // Magnetic fields
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={0} y={0} z={16} wx={62} wy={12} hz={12} p={pal.slate} />
          {[-20, -10, 0, 10, 20].map((x) => (
            <ellipse key={x} cx={iso(x, 0, 22)[0]} cy={iso(x, 0, 22)[1]} rx={6.5} ry={18} fill="none" className={pal.amber.stroke} strokeWidth="2.8" />
          ))}
        </>
      );
    case '9702-21': // Alternating currents
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[2, 34, 4, 34, 4, 34, 2]} zScale={0.95} depth={16} tone="emerald" xSpan={42} closed={false} />
        </>
      );
    case '9702-22': // Quantum physics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={0} y={0} z={0} wx={68} wy={32} hz={6} p={pal.slate} />
          <IsoArrow a={[72, 18]} b={[108, 52]} p={pal.amber} width={2.3} />
          <IsoArrow a={[128, 52]} b={[168, 22]} p={pal.accent} width={2.3} />
          <Sph cx={118} cy={52} r={5.5} p={pal.teal} />
          <Sph cx={170} cy={20} r={4.5} p={pal.accent} />
        </>
      );
    case '9702-23': // Nuclear physics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[8, 34, 24, 46, 44, 40, 34]} zScale={1} depth={16} tone="violet" xSpan={42} />
          <Sph cx={iso(-4, 0, 46)[0]} cy={iso(-4, 0, 46)[1]} r={5.2} p={pal.amber} />
        </>
      );
    case '9702-24': // Medical physics
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <ellipse cx={120} cy={46} rx={34} ry={28} fill="none" className="stroke-[#CBD5E1] dark:stroke-zinc-600" strokeWidth="10" />
          <ellipse cx={120} cy={46} rx={34} ry={28} fill="none" className={pal.teal.stroke} strokeWidth="1.8" strokeDasharray="6 4" />
          <Sph cx={120} cy={46} r={7.5} p={pal.rose} />
        </>
      );
    case '9702-25': // Astronomy & cosmology
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <ellipse cx={120} cy={48} rx={44} ry={16} transform="rotate(-14 120 48)" fill="none" className={pal.violet.stroke} strokeWidth="1.4" opacity="0.65" />
          <ellipse cx={120} cy={48} rx={32} ry={11} transform="rotate(-14 120 48)" fill="none" className={pal.amber.stroke} strokeWidth="1.4" opacity="0.7" />
          <Sph cx={120} cy={48} r={14} p={pal.amber} shadowUid={uid} sy={76} />
          <Sph cx={162} cy={38} r={4.2} p={pal.rose} />
        </>
      );

    // ── 9708 Economics ──────────────────────────────────────────────────────
    case '9708-1': // Basic economic ideas (PPF dome)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[44, 42, 38, 30, 18, 2]} zScale={1} depth={22} tone="accent" xSpan={36} />
          <Sph cx={iso(6, 4, 30)[0]} cy={iso(6, 4, 30)[1]} r={5} p={pal.emerald} />
        </>
      );
    case '9708-2': // Price system (micro)
    case '9708-3': // Gov micro intervention
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[42, 32, 22, 12, 4]} zScale={1} depth={14} yOff={6} tone="accent" xSpan={38} />
          <IsoRibbon uid={uid} values={[4, 14, 24, 34, 44]} zScale={1} depth={14} yOff={-6} tone="teal" xSpan={38} />
          {id === '9708-3' && <IsoRibbon uid={uid} values={[14, 24, 34, 44, 52]} zScale={0.85} depth={8} yOff={-14} tone="amber" xSpan={34} closed={false} />}
          <Sph cx={iso(0, 0, 24)[0]} cy={iso(0, 0, 24)[1]} r={5} p={pal.amber} />
        </>
      );
    case '9708-4': // Macroeconomy
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[8, 12, 18, 32, 46]} zScale={1} depth={14} yOff={-6} tone="teal" xSpan={38} />
          <IsoRibbon uid={uid} values={[42, 34, 26, 18, 10]} zScale={1} depth={14} yOff={6} tone="accent" xSpan={38} />
        </>
      );
    case '9708-5': // Gov macro intervention
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-26} y={4} z={0} wx={14} wy={18} hz={20} p={pal.slate} />
          <IsoBox x={-9} y={4} z={0} wx={14} wy={18} hz={34} p={pal.accent} />
          <IsoBox x={8} y={4} z={0} wx={14} wy={18} hz={26} p={pal.teal} />
          <IsoBox x={25} y={4} z={0} wx={14} wy={18} hz={44} p={pal.amber} />
        </>
      );
    case '9708-6': // International econ
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoBox x={-28} y={0} z={0} wx={22} wy={22} hz={16} p={pal.accent} />
          <IsoBox x={28} y={0} z={0} wx={22} wy={22} hz={24} p={pal.teal} />
          <path d="M94,52 Q120,16 146,44" fill="none" className={pal.amber.stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M146,56 Q120,82 94,60" fill="none" className={pal.emerald.stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case '9708-7': // A2 Market structures / indifference curves
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[44, 24, 14, 9, 6]} zScale={1} depth={18} tone="violet" xSpan={36} />
          <IsoArrow a={iso(-34, 8, 38)} b={iso(28, 8, 6)} p={pal.amber} width={2.2} />
          <Sph cx={iso(-6, 8, 20)[0]} cy={iso(-6, 8, 20)[1]} r={4.8} p={pal.emerald} />
        </>
      );
    case '9708-8': // A2 Market failure / externalities
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[6, 16, 26, 36]} zScale={1} depth={16} yOff={6} tone="teal" xSpan={34} />
          <IsoRibbon uid={uid} values={[16, 28, 40, 50]} zScale={0.9} depth={14} yOff={-6} tone="amber" xSpan={34} />
        </>
      );
    case '9708-9': // A2 Circular flow / multiplier
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <ellipse cx={120} cy={48} rx={40} ry={18} fill="none" className={pal.violet.stroke} strokeWidth="3.5" opacity="0.55" />
          <IsoBox x={-32} y={0} z={4} wx={18} wy={18} hz={16} p={pal.accent} />
          <IsoBox x={32} y={0} z={4} wx={18} wy={18} hz={16} p={pal.emerald} />
        </>
      );
    case '9708-10': // A2 Phillips curve
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[46, 24, 13, 8, 5]} zScale={1} depth={16} tone="violet" xSpan={38} />
          <line x1={iso(-8, 0, 0)[0]} y1={iso(-8, 0, 0)[1]} x2={iso(-8, 0, 48)[0]} y2={iso(-8, 0, 48)[1]} className="stroke-[#94A3B8] dark:stroke-white/35" strokeWidth="1.6" strokeDasharray="3 3" />
        </>
      );
    case '9708-11': // A2 International / exchange rates
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <Sph cx={120} cy={44} r={22} p={pal.accent} shadowUid={uid} sy={76} />
          <ellipse cx={120} cy={44} rx={22} ry={8} fill="none" className="stroke-white/55 dark:stroke-white/30" strokeWidth="1.2" />
          <ellipse cx={120} cy={44} rx={9} ry={22} fill="none" className="stroke-white/45 dark:stroke-white/25" strokeWidth="1.2" />
        </>
      );

    // ── 9709 Mathematics ────────────────────────────────────────────────────
    case '9709-1.1': // Quadratics
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[42, 22, 8, 2, 8, 22, 42]} zScale={1} depth={18} tone="accent" xSpan={38} />
          <Sph cx={iso(-22, 0, 12)[0]} cy={iso(-22, 0, 12)[1]} r={4.2} p={pal.emerald} />
          <Sph cx={iso(22, 0, 12)[0]} cy={iso(22, 0, 12)[1]} r={4.2} p={pal.emerald} />
        </>
      );
    case '9709-1.2': // Functions
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[4, 10, 20, 34, 46]} zScale={0.95} depth={12} yOff={7} tone="accent" xSpan={36} closed={false} />
          <IsoRibbon uid={uid} values={[4, 18, 28, 34, 38]} zScale={0.95} depth={12} yOff={-7} tone="teal" xSpan={36} closed={false} />
        </>
      );
    case '9709-1.3': // Coordinate geometry
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <IsoCyl cx={120} cy={66} r={24} h={8} topClass={pal.accent.top} bodyFill={`url(#${uid}-liq-accent)`} />
          <IsoArrow a={iso(-34, 24, 12)} b={iso(34, -22, 12)} p={pal.amber} width={2.4} />
        </>
      );
    case '9709-1.4': // Circular measure
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <IsoCyl cx={120} cy={68} r={26} h={10} topClass="fill-[#E2E8F0] dark:fill-zinc-700" bodyFill={`url(#${uid}-glass)`} />
          <path d={`M120,58 L146,58 A26,14 0 0,0 132,46 Z`} className={pal.accent.top} />
        </>
      );
    case '9709-1.5': // Trigonometry
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[22, 42, 22, 2, 22, 42, 22]} zScale={1} depth={12} yOff={7} tone="accent" xSpan={42} closed={false} />
          <IsoRibbon uid={uid} values={[42, 22, 2, 22, 42, 22, 2]} zScale={1} depth={12} yOff={-7} tone="teal" xSpan={42} closed={false} />
        </>
      );
    case '9709-1.6': // Series
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[46, 34, 25, 18, 13, 9].map((h, i) => (
            <IsoBox key={i} x={-35 + i * 14} y={0} z={0} wx={10} wy={16} hz={h} p={i === 0 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case '9709-1.7': // Differentiation
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[6, 12, 24, 38, 44, 36]} zScale={1} depth={22} tone="accent" xSpan={38} />
          <polygon points={pts([iso(-16, -6, 18), iso(18, -6, 46), iso(18, 10, 46), iso(-16, 10, 18)])} fill={`url(#${uid}-plane-amber)`} className={pal.amber.stroke} strokeWidth="1" />
          <Sph cx={iso(2, 2, 32)[0]} cy={iso(2, 2, 32)[1]} r={4.6} p={pal.amber} />
        </>
      );
    case '9709-1.8': // Integration
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[16, 28, 38, 34, 22].map((h, i) => (
            <IsoBox key={i} x={-28 + i * 14} y={0} z={0} wx={12} wy={18} hz={h} p={pal.teal} opacity={0.9} />
          ))}
          <IsoRibbon uid={uid} values={[10, 26, 42, 38, 22]} zScale={1} depth={12} tone="accent" xSpan={36} closed={false} />
        </>
      );
    case '9709-2.1': // Pure 2 Algebra (modulus V-prism)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[44, 22, 2, 22, 44]} zScale={1} depth={20} tone="accent" xSpan={36} />
        </>
      );
    case '9709-3.1': // A2 Algebra & partial fractions
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[4, 8, 16, 42]} zScale={1} depth={14} xSpan={16} yOff={6} tone="violet" />
          <IsoBox x={22} y={-4} z={0} wx={26} wy={14} hz={24} p={pal.teal} opacity={0.7} />
        </>
      );
    case '9709-3.2': // A2 Log & exp
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[3, 6, 12, 26, 48]} zScale={0.92} depth={12} yOff={7} tone="violet" xSpan={36} closed={false} />
          <IsoRibbon uid={uid} values={[2, 20, 30, 36, 40]} zScale={0.92} depth={12} yOff={-7} tone="amber" xSpan={36} closed={false} />
        </>
      );
    case '9709-3.3': // A2 Trig (sec, cosec, cot)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[44, 26, 20, 26, 44]} zScale={0.95} depth={18} tone="violet" xSpan={36} />
        </>
      );
    case '9709-3.4': // A2 Differentiation
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[12, 34, 42, 24, 14, 32]} zScale={1} depth={20} tone="violet" xSpan={38} />
          <Sph cx={iso(-10, 0, 40)[0]} cy={iso(-10, 0, 40)[1]} r={5} p={pal.amber} />
        </>
      );
    case '9709-3.5': // A2 Integration (solid of revolution)
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={44} />
          {[14, 20, 24, 22, 16, 12].map((r, i) => (
            <ellipse key={i} cx={120} cy={74 - i * 8} rx={r} ry={r * 0.44} fill={`url(#${uid}-plane-accent)`} className={pal.violet.stroke} strokeWidth="1.2" />
          ))}
        </>
      );
    case '9709-3.6': // A2 Numerical methods (cobweb)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[4, 14, 24, 34, 44]} zScale={1} depth={12} yOff={6} tone="teal" xSpan={34} closed={false} />
          <path d="M84,66 L84,48 L108,48 L108,36 L128,36 L128,28" fill="none" className={pal.amber.stroke} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case '9709-3.7': // A2 Vectors (parallelepiped)
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <IsoBox x={0} y={0} z={4} wx={36} wy={32} hz={34} p={pal.glass} opacity={0.85} />
          <IsoArrow a={iso(-18, 16, 4)} b={iso(18, -16, 38)} p={pal.violet} width={3} />
          <Sph cx={iso(18, -16, 38)[0]} cy={iso(18, -16, 38)[1]} r={4.5} p={pal.amber} />
        </>
      );
    case '9709-3.8': // A2 Differential equations
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[-28, -10, 8, 26].map((x) => [10, 26].map((z) => (
            <line key={`${x}-${z}`} x1={iso(x - 4, 0, z - 2)[0]} y1={iso(x - 4, 0, z - 2)[1]} x2={iso(x + 4, 0, z + 3)[0]} y2={iso(x + 4, 0, z + 3)[1]} className="stroke-[#94A3B8]/70 dark:stroke-white/30" strokeWidth="1.4" strokeLinecap="round" />
          )))}
          <IsoRibbon uid={uid} values={[4, 10, 22, 38, 46]} zScale={0.95} depth={12} tone="violet" xSpan={38} closed={false} />
        </>
      );
    case '9709-3.9': // A2 Complex numbers (Argand plane)
      return (
        <>
          <IsoPedestal uid={uid} w={54} d={46} />
          <ellipse cx={120} cy={66} rx={32} ry={17} fill={`url(#${uid}-plane-accent)`} className={pal.violet.stroke} strokeWidth="1.2" opacity="0.7" />
          <IsoArrow a={iso(0, 0, 10)} b={iso(24, -14, 40)} p={pal.amber} width={2.8} />
          <Sph cx={iso(24, -14, 40)[0]} cy={iso(24, -14, 40)[1]} r={5.2} p={pal.violet} />
        </>
      );
    case '9709-4.1': // Forces & equilibrium (inclined plane)
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <polygon points={pts([iso(-36, 12, 0), iso(34, 12, 0), iso(34, 12, 34)])} className={pal.slate.left} />
          <polygon points={pts([iso(-36, -12, 0), iso(-36, 12, 0), iso(34, 12, 34), iso(34, -12, 34)])} className={pal.slate.top} />
          <g transform="rotate(-24 124 44)">
            <rect x={110} y={32} width={22} height={18} rx={2} className={pal.accent.left} />
            <rect x={110} y={30} width={22} height={5} rx={1} className={pal.accent.top} />
          </g>
        </>
      );
    case '9709-4.2': // Kinematics straight line
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[2, 38, 38, 38, 2]} zScale={1} depth={18} tone="accent" xSpan={40} />
        </>
      );
    case '9709-4.3': // Momentum
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={40} />
          <IsoBox x={0} y={0} z={0} wx={84} wy={20} hz={4} p={pal.slate} />
          <Sph cx={96} cy={54} r={12} p={pal.emerald} shadowUid={uid} sy={72} />
          <Sph cx={144} cy={54} r={14} p={pal.accent} shadowUid={uid} sy={72} />
        </>
      );
    case '9709-4.5': // Energy, work & power
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[44, 34, 18, 8, 4, 4]} zScale={1} depth={16} tone="teal" xSpan={40} />
          <Sph cx={iso(-26, 0, 38)[0]} cy={iso(-26, 0, 38)[1]} r={6} p={pal.amber} />
        </>
      );
    case '9709-5.1': // Representation of data (box plot)
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={40} />
          <line x1={74} y1={52} x2={166} y2={52} className="stroke-[#64748B] dark:stroke-zinc-400" strokeWidth="2.4" strokeLinecap="round" />
          <IsoBox x={0} y={0} z={14} wx={44} wy={20} hz={16} p={pal.accent} />
          <line x1={126} y1={42} x2={126} y2={62} className="stroke-[#FCD34D]" strokeWidth="2.8" />
        </>
      );
    case '9709-5.2': // Permutations & combinations (pyramid)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={-16} y={0} z={0} wx={16} wy={16} hz={14} p={pal.slate} />
          <IsoBox x={0} y={0} z={0} wx={16} wy={16} hz={14} p={pal.accent} />
          <IsoBox x={16} y={0} z={0} wx={16} wy={16} hz={14} p={pal.slate} />
          <IsoBox x={-8} y={0} z={14} wx={16} wy={16} hz={14} p={pal.teal} />
          <IsoBox x={8} y={0} z={14} wx={16} wy={16} hz={14} p={pal.teal} />
          <IsoBox x={0} y={0} z={28} wx={16} wy={16} hz={14} p={pal.amber} />
        </>
      );
    case '9709-5.3': // Probability (tree)
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <Bond a={[76, 52]} b={[118, 34]} />
          <Bond a={[76, 52]} b={[118, 68]} />
          <Bond a={[118, 34]} b={[162, 24]} />
          <Bond a={[118, 34]} b={[162, 46]} />
          <Bond a={[118, 68]} b={[162, 62]} />
          <Sph cx={76} cy={52} r={7.5} p={pal.accent} />
          <Sph cx={118} cy={34} r={6} p={pal.teal} />
          <Sph cx={118} cy={68} r={6} p={pal.amber} />
          <Sph cx={162} cy={24} r={5} p={pal.emerald} />
          <Sph cx={162} cy={46} r={5} p={pal.slate} />
          <Sph cx={162} cy={62} r={5} p={pal.rose} />
        </>
      );
    case '9709-5.4': // Discrete random variables
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          {[14, 42, 32, 18, 8].map((h, i) => (
            <IsoBox key={i} x={-30 + i * 15} y={0} z={0} wx={11} wy={18} hz={h} p={i === 1 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case '9709-5.5': // Normal distribution
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[2, 4, 14, 34, 46, 34, 14, 4, 2]} zScale={1} depth={22} tone="accent" xSpan={42} />
        </>
      );
    case '9709-6.1': // A2 Poisson distribution
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          {[18, 40, 44, 32, 20, 11, 6].map((h, i) => (
            <IsoBox key={i} x={-36 + i * 12} y={0} z={0} wx={8.5} wy={18} hz={h} p={i === 2 ? pal.violet : pal.teal} />
          ))}
        </>
      );
    case '9709-6.2': // A2 Linear combinations
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[2, 8, 28, 46, 28, 8, 2]} zScale={0.95} depth={14} yOff={7} tone="accent" xSpan={36} />
          <IsoRibbon uid={uid} values={[2, 10, 22, 30, 22, 10, 2]} zScale={0.95} depth={14} yOff={-7} tone="teal" xSpan={42} />
        </>
      );
    case '9709-6.3': // A2 Continuous random variables
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoRibbon uid={uid} values={[2, 24, 44, 20, 6]} zScale={1} depth={20} tone="violet" xSpan={36} />
        </>
      );
    case '9709-6.4': // A2 Sampling & estimation
      return (
        <>
          <IsoPedestal uid={uid} w={56} d={44} />
          <IsoBox x={0} y={0} z={0} wx={64} wy={26} hz={10} p={pal.slate} opacity={0.8} />
          <IsoBox x={0} y={0} z={10} wx={34} wy={20} hz={22} p={pal.violet} />
          <Sph cx={iso(0, 0, 38)[0]} cy={iso(0, 0, 38)[1]} r={5} p={pal.amber} />
        </>
      );
    case '9709-6.5': // A2 Hypothesis tests
      return (
        <>
          <IsoPedestal uid={uid} w={58} d={44} />
          <IsoRibbon uid={uid} values={[2, 6, 18, 38, 46, 38, 18, 6, 2]} zScale={1} depth={20} tone="violet" xSpan={42} />
          <IsoBox x={30} y={0} z={0} wx={16} wy={18} hz={12} p={pal.rose} opacity={0.85} />
        </>
      );
    default:
      return null;
  }
}

function renderCategoryFallback(category: CardArtCategory, uid: string, pal: Record<Tone, Palette>): ReactNode {
  switch (category) {
    case 'chem-physical':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoFlask uid={uid} cx={120} cy={76} r={20} bodyH={22} neckH={18} liqTone="accent" />
        </>
      );
    case 'chem-inorganic':
      return (
        <>
          <IsoPedestal uid={uid} />
          {[-18, 0, 18].map((x) => [-12, 12].map((y) => (
            <Sph key={`${x}${y}`} cx={iso(x, y, 16)[0]} cy={iso(x, y, 16)[1]} r={7.5} p={(x + y) % 2 === 0 ? pal.accent : pal.teal} />
          )))}
        </>
      );
    case 'chem-organic':
      return (
        <>
          <IsoPedestal uid={uid} />
          <polygon points={pts([0, 1, 2, 3, 4, 5].map((i) => iso(Math.cos((i * Math.PI) / 3) * 24, Math.sin((i * Math.PI) / 3) * 24, 18)))} className={`${pal.accent.top} ${pal.accent.rim}`} strokeWidth="1" />
        </>
      );
    case 'phys-mechanics':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoBox x={-10} y={0} z={0} wx={26} wy={22} hz={24} p={pal.accent} />
          <IsoArrow a={iso(4, 0, 12)} b={iso(34, 0, 12)} p={pal.emerald} width={2.8} />
        </>
      );
    case 'phys-waves':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoRibbon uid={uid} values={[20, 42, 20, 4, 20, 42, 20]} depth={18} tone="teal" xSpan={40} />
        </>
      );
    case 'phys-electricity':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoBox x={0} y={0} z={0} wx={60} wy={32} hz={6} p={pal.emerald} />
          <IsoBox x={0} y={0} z={6} wx={24} wy={12} hz={12} p={pal.accent} />
        </>
      );
    case 'phys-modern':
      return (
        <>
          <IsoPedestal uid={uid} />
          <ellipse cx={120} cy={48} rx={36} ry={14} fill="none" className={pal.violet.stroke} strokeWidth="1.8" />
          <Sph cx={120} cy={48} r={12} p={pal.accent} />
        </>
      );
    case 'econ-micro':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoRibbon uid={uid} values={[42, 28, 16, 4]} depth={14} yOff={5} tone="accent" xSpan={36} />
          <IsoRibbon uid={uid} values={[4, 16, 28, 42]} depth={14} yOff={-5} tone="teal" xSpan={36} />
        </>
      );
    case 'econ-macro':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoBox x={-22} y={0} z={0} wx={16} wy={18} hz={22} p={pal.accent} />
          <IsoBox x={0} y={0} z={0} wx={16} wy={18} hz={34} p={pal.teal} />
          <IsoBox x={22} y={0} z={0} wx={16} wy={18} hz={42} p={pal.amber} />
        </>
      );
    case 'maths-pure':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoRibbon uid={uid} values={[42, 18, 4, 18, 42]} depth={18} tone="accent" xSpan={36} />
        </>
      );
    case 'maths-stats':
      return (
        <>
          <IsoPedestal uid={uid} />
          {[18, 34, 46, 30, 14].map((h, i) => (
            <IsoBox key={i} x={-28 + i * 14} y={0} z={0} wx={10} wy={18} hz={h} p={i === 2 ? pal.accent : pal.teal} />
          ))}
        </>
      );
    case 'maths-mechanics':
      return (
        <>
          <IsoPedestal uid={uid} />
          <IsoRibbon uid={uid} values={[4, 24, 38, 38, 4]} depth={18} tone="accent" xSpan={38} />
        </>
      );
  }
}

export function SyllabusCardArt({ topic }: { topic: SyllabusTopic }) {
  const rawId = useId();
  const uid = `sci${rawId.replace(/:/g, '').replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const isA2 = topic.level === 'A2';
  const category = getCategoryForTopic(topic);
  const pal = makePalettes(uid, isA2);

  const specific = renderSpecificIso(topic.id, uid, pal);

  return (
    <svg
      viewBox="-28 -14 296 148"
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-full max-w-[270px] transition-transform duration-300 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <IsoDefs uid={uid} isA2={isA2} />
      {specific ?? renderCategoryFallback(category, uid, pal)}
    </svg>
  );
}
