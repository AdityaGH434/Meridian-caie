import { Check, CheckCircle2, FileText, XCircle } from 'lucide-react';
import {
  getDirectPdfUrl,
  PAPER_BANK_BY_SUBJECT,
  type PaperBankEntry,
} from '../../lib/paper-bank';

function findVerifiedPaperExample(paperCode: string): PaperBankEntry | undefined {
  return PAPER_BANK_BY_SUBJECT['9701'].find((entry) => entry.paperCode === paperCode);
}

const EXAMPLE_PAPER_22 = findVerifiedPaperExample('9701/22/M/J/26');

export function DecoderShowcasePreview() {
  return (
    <div className="w-full max-w-[780px] mx-auto rounded-[20px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden text-left">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-black/[0.06] dark:border-white/[0.1] bg-[#FAFAFC] dark:bg-[#242426]">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] min-w-0">
          <span className="font-semibold whitespace-nowrap">Mark-Scheme Decoder</span>
          <span aria-hidden="true" className="text-[#8E8E93]">·</span>
          <span className="text-[#6E6E73] dark:text-[#A1A1A6] truncate">Auto-detected rubric audit</span>
        </div>
        <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] shrink-0">
          Example
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.06] dark:divide-white/[0.1]">
        {/* 9701 Chemistry Example */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-baseline justify-between gap-2 text-[12px]">
            <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
              9701 Chemistry · Paper 2
            </span>
            <span className="font-mono text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums shrink-0">
              1/2 marks
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-[#1D1D1F]/80 dark:text-[#F5F5F7]/85">
            State the reagent and condition to oxidise propan-1-ol to propanoic acid: <span className="font-mono font-semibold text-[#1D1D1F] dark:text-white">K₂Cr₂O₇</span>
          </p>
          <div className="space-y-2 pt-0.5">
            <div className="flex items-start gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#34C759]/14 dark:bg-[#30D158]/20 px-2 py-0.5 font-mono font-bold text-[#1D7A36] dark:text-[#4DE074] text-[10.5px] shrink-0 mt-0.5">
                <CheckCircle2 className="h-3 w-3" />
                M1
              </span>
              <span className="text-[#1D1D1F]/85 dark:text-[#E5E5EA] leading-snug">
                Identified potassium dichromate(VI), K₂Cr₂O₇
              </span>
            </div>
            <div className="flex items-start gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF3B30]/12 dark:bg-[#FF453A]/20 px-2 py-0.5 font-mono font-bold text-[#C62828] dark:text-[#FF6961] text-[10.5px] shrink-0 mt-0.5">
                <XCircle className="h-3 w-3" />
                A1
              </span>
              <span className="text-[#6E6E73] dark:text-[#A1A1A6] leading-snug">
                Missing “acidified” and “heat under reflux”
              </span>
            </div>
          </div>
        </div>

        {/* 9709 Mathematics Example */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-baseline justify-between gap-2 text-[12px]">
            <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
              9709 Maths · Paper 3
            </span>
            <span className="font-mono text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums shrink-0">
              2/2 marks
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-[#1D1D1F]/80 dark:text-[#F5F5F7]/85">
            Find <span className="font-mono font-semibold text-[#1D1D1F] dark:text-white">∫ cos³θ dθ</span> using a trigonometric identity.
          </p>
          <div className="space-y-2 pt-0.5">
            <div className="flex items-start gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#34C759]/14 dark:bg-[#30D158]/20 px-2 py-0.5 font-mono font-bold text-[#1D7A36] dark:text-[#4DE074] text-[10.5px] shrink-0 mt-0.5">
                <CheckCircle2 className="h-3 w-3" />
                M1
              </span>
              <span className="text-[#1D1D1F]/85 dark:text-[#E5E5EA] leading-snug">
                Rewrote cos³θ as (1 − sin²θ) cos θ
              </span>
            </div>
            <div className="flex items-start gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#34C759]/14 dark:bg-[#30D158]/20 px-2 py-0.5 font-mono font-bold text-[#1D7A36] dark:text-[#4DE074] text-[10.5px] shrink-0 mt-0.5">
                <CheckCircle2 className="h-3 w-3" />
                A1
              </span>
              <span className="text-[#1D1D1F]/85 dark:text-[#E5E5EA] leading-snug">
                Correctly integrated to sin θ − ⅓sin³θ + c
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CambrillionHorizonPreview() {
  return (
    <div
      className="relative w-full max-w-[980px] mx-auto rounded-[20px] overflow-hidden border border-white/[0.12] bg-[#040711] shadow-[0_30px_80px_-24px_rgba(10,132,255,0.28)]"
      aria-label="Preview of the Cambrillion Odyssey ship sailing from dawn toward starlight"
    >
      <svg
        viewBox="0 0 980 260"
        className="block w-full h-[180px] sm:h-[220px] md:h-[250px]"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Odyssey ship sailing across a dawn-to-starlight Meridian ocean horizon"
      >
        <defs>
          {/* Dawn-to-starlight horizontal sky gradient */}
          <linearGradient id="homeSkyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1B1936" />
            <stop offset="28%" stopColor="#2F264A" />
            <stop offset="56%" stopColor="#112240" />
            <stop offset="100%" stopColor="#040712" />
          </linearGradient>

          {/* Warm dawn glow emerging on the left horizon */}
          <radialGradient id="homeDawnGlow" cx="18%" cy="68%" r="48%">
            <stop offset="0%" stopColor="#FF9F5A" stopOpacity="0.62" />
            <stop offset="32%" stopColor="#F56565" stopOpacity="0.24" />
            <stop offset="72%" stopColor="#0A84FF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#040712" stopOpacity="0" />
          </radialGradient>

          {/* Starlight meridian beacon glow on the right */}
          <radialGradient id="homeMeridianGlow" cx="84%" cy="64%" r="34%">
            <stop offset="0%" stopColor="#64D2FF" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#0A84FF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#040712" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="homeSeaBack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22456D" />
            <stop offset="48%" stopColor="#123254" />
            <stop offset="100%" stopColor="#071326" />
          </linearGradient>

          <linearGradient id="homeSeaFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F3052" />
            <stop offset="100%" stopColor="#040A18" />
          </linearGradient>

          <linearGradient id="homeWakeGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#64D2FF" stopOpacity="0" />
            <stop offset="65%" stopColor="#64D2FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.58" />
          </linearGradient>

          <linearGradient id="homeBeaconBeam" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#FFD60A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFD60A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sky base + dawn/starlight atmospheric sweeps */}
        <rect width="980" height="260" fill="url(#homeSkyGrad)" />
        <rect width="980" height="260" fill="url(#homeDawnGlow)" />
        <rect width="980" height="260" fill="url(#homeMeridianGlow)" />

        {/* Distant starfield concentrating toward the right night horizon */}
        <g fill="#FFFFFF">
          <circle cx="520" cy="36" r="1" opacity="0.45" />
          <circle cx="584" cy="68" r="1.2" opacity="0.55" />
          <circle cx="638" cy="28" r="1.5" opacity="0.8" />
          <circle cx="692" cy="52" r="1" opacity="0.5" />
          <circle cx="726" cy="96" r="1.1" opacity="0.45" />
          <circle cx="764" cy="32" r="1.6" opacity="0.88" />
          <circle cx="808" cy="74" r="1" opacity="0.65" />
          <circle cx="842" cy="24" r="1.3" opacity="0.72" />
          <circle cx="888" cy="54" r="1.7" opacity="0.9" />
          <circle cx="922" cy="38" r="1" opacity="0.6" />
          <circle cx="944" cy="86" r="1.2" opacity="0.55" />
          <circle cx="654" cy="112" r="1" opacity="0.38" />
          <circle cx="748" cy="62" r="0.9" opacity="0.6" />
          <circle cx="866" cy="92" r="1" opacity="0.5" />
          <circle cx="448" cy="44" r="0.9" opacity="0.32" />
        </g>

        {/* Rising dawn sun disc */}
        <circle cx="176" cy="176" r="34" fill="#FFD194" opacity="0.28" />
        <circle cx="176" cy="176" r="20" fill="#FFE6B8" opacity="0.78" />

        {/* Subtle horizon line */}
        <line x1="0" y1="176" x2="980" y2="176" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />

        {/* Prime Meridian starlight beacon at far right */}
        <polygon points="826,176 806,58 846,58" fill="url(#homeBeaconBeam)" className="animate-lighthouse-pulse" />
        <circle cx="826" cy="148" r="3.5" fill="#FFD60A" />
        <path
          d="M819 176 L822 150 H830 L833 176 Z"
          fill="#1B263B"
          stroke="#FFD60A"
          strokeOpacity="0.75"
          strokeWidth="1"
        />

        {/* Back sea wave band */}
        <path
          d="M0 178 Q120 164 245 178 T490 178 T735 178 T980 178 V260 H0 Z"
          fill="url(#homeSeaBack)"
        />

        {/* Soft dawn water reflection shimmer */}
        <rect x="132" y="182" width="88" height="2" rx="1" fill="#FFD699" opacity="0.36" />
        <rect x="148" y="190" width="56" height="2" rx="1" fill="#FFD699" opacity="0.22" />
        <rect x="158" y="198" width="36" height="1.5" rx="0.75" fill="#FFD699" opacity="0.16" />

        {/* Glowing ship wake */}
        <path
          d="M250 189 Q370 184 466 184 L468 192 Q370 198 250 189 Z"
          fill="url(#homeWakeGrad)"
        />

        {/* Odyssey Caravel silhouette with static position group and inner gentle ocean bobbing group */}
        <g transform="translate(454, 114)">
          <g transform="scale(1.06)" className="animate-ocean-bob">
            {/* Stern lantern glow */}
            <circle cx="22" cy="47" r="12" fill="#FFCD6B" fillOpacity="0.32" />
            {/* Main mast & aft spar */}
            <line x1="48" y1="8" x2="48" y2="56" stroke="#E2E8F0" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="30" y1="22" x2="30" y2="56" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            {/* Billowing pennant */}
            <path d="M48 9 L66 13 L48 18 Z" fill="#64D2FF" />
            {/* Primary mainsail */}
            <path d="M50 14 Q74 28 73 51 H50 Z" fill="#F8FAFC" />
            <path d="M50 14 Q62 29 59 51 H50 Z" fill="#C9E2F5" fillOpacity="0.55" />
            {/* Jib / foresail */}
            <path d="M53 19 Q82 36 86 52 H73 Q74 34 53 19 Z" fill="#7DD3FC" fillOpacity="0.92" />
            {/* Aft lateen sail */}
            <path d="M32 25 Q43 34 44 51 H32 Z" fill="#93C5FD" fillOpacity="0.88" />
            {/* Brass bowsprit */}
            <path d="M78 55 L99 45" stroke="#93C5FD" strokeWidth="2.6" strokeLinecap="round" />
            {/* Hull */}
            <path
              d="M14 51 L24 55 H84 L92 50 L82 67 Q76 72 64 72 H30 Q20 72 15 62 Z"
              fill="#1E2B3E"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <path d="M18 59 H86" stroke="#64D2FF" strokeWidth="2" strokeOpacity="0.82" />
            <circle cx="22" cy="48" r="2.6" fill="#FFE699" />
            <rect x="19" y="54" width="12" height="5" rx="1" fill="#FFD97D" fillOpacity="0.72" />
          </g>
        </g>

        {/* Front wave crest */}
        <path
          d="M0 198 Q140 184 285 198 T570 198 T855 198 T1140 198 V260 H0 Z"
          fill="url(#homeSeaFront)"
          fillOpacity="0.92"
        />
        <path
          d="M0 198 Q140 184 285 198 T570 198 T855 198 T980 192"
          fill="none"
          stroke="#64D2FF"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />

        {/* Quiet horizon route line */}
        <line x1="176" y1="226" x2="826" y2="226" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
        <circle cx="176" cy="226" r="3" fill="#FFD194" />
        <circle cx="508" cy="226" r="3.5" fill="#64D2FF" />
        <circle cx="826" cy="226" r="3.5" fill="#FFD60A" />
        <text x="176" y="244" textAnchor="middle" fill="#D4D4D8" className="font-mono uppercase tracking-[0.2em] text-[10px] font-medium tabular-nums">
          Home Port
        </text>
        <text x="508" y="244" textAnchor="middle" fill="#64D2FF" className="font-mono uppercase tracking-[0.2em] text-[10px] font-medium tabular-nums">
          Daily 7 Voyage
        </text>
        <text x="826" y="244" textAnchor="middle" fill="#FFD60A" className="font-mono uppercase tracking-[0.2em] text-[10px] font-medium tabular-nums">
          The Prime Meridian
        </text>
      </svg>
    </div>
  );
}

export function PaperBankShowcasePreview() {
  const entry = EXAMPLE_PAPER_22;

  return (
    <div className="w-full max-w-[480px] min-h-[172px] flex flex-col justify-between mx-auto rounded-[18px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_18px_46px_-20px_rgba(0,0,0,0.14)] dark:shadow-[0_18px_46px_-18px_rgba(0,0,0,0.6)] overflow-hidden text-left">
      <div className="px-4 py-2.5 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC] dark:bg-[#242426] flex items-center justify-between gap-2">
        <span className="font-display text-[13.5px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
          May/June 2026
        </span>
        <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
          Example
        </span>
      </div>

      <div className="flex-1 px-4 py-4 flex flex-col justify-between gap-3.5">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-emerald-600 text-white shrink-0"
          >
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
                9701/22/M/J/26
              </span>
              <span className="text-[#8E8E93] text-[11px]" aria-hidden="true">•</span>
              <span className="font-mono text-[11.5px] text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                9701_s26_qp_22.pdf
              </span>
            </div>
            <div className="text-[11.5px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
              Paper 2 AS Structured · Var 2
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08]">
          <span className="font-mono text-[11.5px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
            {entry?.hasVerifiedThreshold && entry.verifiedThresholdA != null
              ? `A: ${entry.verifiedThresholdA}/${entry.maxMarks} (${entry.thresholdAPct}%)`
              : 'A: 37/60 (62%)'}
          </span>

          <div className="inline-flex items-center gap-1">
            {(['qp', 'ms', 'er', 'gt'] as const).map((res) => {
              const href = entry
                ? getDirectPdfUrl(entry, res)
                : `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9701_s26_${res}${res === 'qp' || res === 'ms' ? '_22' : ''}.pdf`;
              return (
                <a
                  key={res}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    res === 'ms'
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3] hover:text-white'
                      : res === 'gt'
                        ? 'bg-[#AF52DE]/10 dark:bg-[#BF5AF2]/18 text-[#7D2CA8] dark:text-[#DA8FFF] hover:bg-[#AF52DE] hover:text-white'
                        : 'bg-black/[0.05] dark:bg-white/[0.1] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.1] dark:hover:bg-white/[0.18]'
                  }`}
                >
                  {res.toUpperCase()}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocalPdfShowcasePreview() {
  return (
    <div className="w-full max-w-[480px] min-h-[172px] flex flex-col justify-between mx-auto rounded-[18px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_18px_46px_-20px_rgba(0,0,0,0.14)] dark:shadow-[0_18px_46px_-18px_rgba(0,0,0,0.6)] overflow-hidden text-left">
      <div className="px-4 py-2.5 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC] dark:bg-[#242426] flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
          <FileText className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF] shrink-0" />
          <span className="truncate">9701_s26_qp_22.pdf</span>
        </span>
        <span className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums shrink-0">
          p. 2 / 16
        </span>
      </div>

      <div className="flex-1 grid grid-cols-12 divide-x divide-black/[0.06] dark:divide-white/[0.1]">
        {/* Left pane: clean PDF sheet */}
        <div className="col-span-7 p-3.5 bg-[#F7F7F9] dark:bg-[#1C1C1E]">
          <div className="rounded-[10px] bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.08] p-3 space-y-2">
            <div className="flex items-center justify-between text-[10.5px] font-mono font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
              <span>Question 1</span>
              <span className="tabular-nums">[3]</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-black/[0.09] dark:bg-white/[0.14]" />
              <div className="h-2 w-[88%] rounded bg-black/[0.08] dark:bg-white/[0.12]" />
              <div className="h-2 w-[62%] rounded bg-black/[0.07] dark:bg-white/[0.1]" />
            </div>
            <div className="pt-1.5 border-t border-dashed border-black/[0.12] dark:border-white/[0.14]">
              <div className="h-2 w-[72%] rounded bg-[#0071E3]/18 dark:bg-[#64D2FF]/22" />
            </div>
          </div>
        </div>

        {/* Right pane: extracted question list */}
        <div className="col-span-5 flex flex-col">
          <div className="px-2.5 py-2 border-b border-black/[0.05] dark:border-white/[0.08] text-[10.5px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
            Extracted Questions
          </div>
          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.08] text-[11px]">
            <div className="px-2.5 py-2 bg-[#0071E3]/[0.08] dark:bg-[#0A84FF]/16 flex items-center justify-between">
              <span className="font-mono font-bold text-[#0071E3] dark:text-[#64D2FF]">Q1</span>
              <span className="font-mono text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">p. 2</span>
            </div>
            <div className="px-2.5 py-2 flex items-center justify-between">
              <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Q2</span>
              <span className="font-mono text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">p. 4</span>
            </div>
            <div className="px-2.5 py-2 flex items-center justify-between">
              <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Q3</span>
              <span className="font-mono text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">p. 6</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
