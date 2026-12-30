import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { CalendarClock, Pause, Play, ArrowRight, FileUp, Sparkles } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import { FULL_PAPER_BANK, PAPER_BANK_BY_SUBJECT } from '../../lib/paper-bank';
import { getNextExamCountdown } from '../../utils/examCountdown';
import { getNextPersonalExamSummary } from '../../utils/examTimetable';
import type { VaultSection } from '../vault/ResourceVault';
import type { SubjectCode } from '../../types/caie';

const LazyCambrillionPreview = React.lazy(() =>
  import('./HomeShowcasePreviews').then((m) => ({ default: m.CambrillionHorizonPreview }))
);

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

interface HeroLandingViewProps {
  activeSubject: SubjectCode;
  onSelectSubject: (code: SubjectCode) => void;
  onOpenWorkspace: () => void;
  onOpenSyllabus: () => void;
  onOpenVaultSection: (section: VaultSection, topicId?: string) => void;
  onOpenTopicals: () => void;
  onOpenDecoder: () => void;
  onOpenTimetable?: () => void;
  onPlayCambrillion: () => void;
  onDropPdfFiles: (files: File[]) => void;
  onOpenCommandPalette: () => void;
}

function DeferredSlot({
  children,
  fallbackClassName,
}: {
  children: React.ReactNode;
  fallbackClassName: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="w-full flex justify-center">
      {visible ? (
        <Suspense fallback={<div className={fallbackClassName} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : (
        <div className={fallbackClassName} aria-hidden="true" />
      )}
    </div>
  );
}

export function HeroLandingView({
  onSelectSubject,
  onOpenWorkspace,
  onOpenSyllabus,
  onOpenVaultSection,
  onOpenTopicals,
  onOpenDecoder,
  onOpenTimetable,
  onPlayCambrillion,
  onDropPdfFiles,
}: HeroLandingViewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dropWarning, setDropWarning] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const countdown = useMemo(() => getNextExamCountdown(), []);
  const personalCountdown = useMemo(() => getNextPersonalExamSummary(), []);

  const handleFiles = (raw: File[]) => {
    setDropWarning(null);
    const pdfs = raw.filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (pdfs.length === 0) {
      setDropWarning('Please choose a .pdf past paper file.');
      return;
    }
    onDropPdfFiles(pdfs.slice(0, 2));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(Array.from(e.dataTransfer.files));
  };

  return (
    <div className="w-full bg-[#EAE8E1] dark:bg-[#0B0C10] text-[#141414] dark:text-[#F5F5F7] relative overflow-hidden transition-colors duration-200">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        onChange={(e) => {
          if (e.target.files) handleFiles(Array.from(e.target.files));
          e.target.value = '';
        }}
        className="hidden"
        aria-label="Choose past paper PDF files"
      />

      {/* 1. Original Line Doodles in Empty Margins (Hidden on phones, gentle float, non-intrusive) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block opacity-20 dark:opacity-25 select-none z-0">
        {/* Top-Left: Compass doodle */}
        <div className="absolute top-20 left-10 animate-float">
          <svg className="w-20 h-20 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="38" strokeDasharray="4 4" />
            <polygon points="50,15 56,44 85,50 56,56 50,85 44,56 15,50 44,44" fill="currentColor" opacity="0.15" />
            <line x1="50" y1="12" x2="50" y2="88" />
            <line x1="12" y1="50" x2="88" y2="50" />
          </svg>
        </div>

        {/* Mid-Left: Anchor doodle */}
        <div className="absolute top-[42%] left-12 animate-float-delayed">
          <svg className="w-16 h-20 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 80 100">
            <circle cx="40" cy="20" r="8" />
            <line x1="40" y1="28" x2="40" y2="80" strokeWidth="2" />
            <line x1="22" y1="42" x2="58" y2="42" strokeWidth="2" />
            <path d="M 20 65 Q 40 95, 60 65" />
            <path d="M 14 60 L 22 68 M 66 60 L 58 68" />
          </svg>
        </div>

        {/* Lower-Left: Paper Boat doodle */}
        <div className="absolute top-[72%] left-14 animate-float">
          <svg className="w-24 h-16 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 120 80">
            <polygon points="10,50 110,50 90,70 30,70" />
            <polygon points="50,10 50,50 90,50" />
            <polygon points="70,20 70,50 105,50" opacity="0.6" />
          </svg>
        </div>

        {/* Top-Right: Lighthouse doodle */}
        <div className="absolute top-24 right-12 animate-float-delayed">
          <svg className="w-16 h-24 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 80 120">
            <path d="M 28 20 L 52 20 L 56 100 L 24 100 Z" />
            <path d="M 24 35 L 56 35 M 26 65 L 54 65 M 28 85 L 52 85" />
            <path d="M 32 10 L 48 10 L 48 20 L 32 20 Z" />
            <path d="M 16 15 L 32 12 M 64 15 L 48 12" strokeDasharray="2 2" />
          </svg>
        </div>

        {/* Mid-Right: Benzene Ring doodle */}
        <div className="absolute top-[38%] right-16 animate-float">
          <svg className="w-20 h-20 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 100 100">
            <polygon points="50,12 83,31 83,69 50,88 17,69 17,31" />
            <circle cx="50" cy="50" r="24" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* Lower-Right: √x Math doodle */}
        <div className="absolute top-[68%] right-14 animate-float-delayed">
          <svg className="w-20 h-20 stroke-[#141414] dark:stroke-white fill-none stroke-[1.5]" viewBox="0 0 100 100">
            <path d="M 15 65 L 30 75 L 45 30 L 85 30" strokeWidth="2" />
            <text x="50" y="72" className="font-serif italic text-2xl fill-current" stroke="none">x</text>
          </svg>
        </div>
      </div>

      {/* Hero Section */}
      <section
        aria-labelledby="hero-title"
        className="relative w-full min-h-[100svh] md:min-h-[640px] flex flex-col items-center justify-center pt-20 pb-16 px-6 text-center z-10"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* Interactive Exam Countdown Pill -> Opens Personal Exam Timetable */}
          <button
            type="button"
            onClick={onOpenTimetable}
            title="Open Personal Exam Timetable & Session Countdown"
            className="liquid-glass-pill group inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-4 py-1.5 text-[12px] font-medium text-[#141414]/75 dark:text-[#A1A1A6] tabular-nums mb-6 border border-[#141414]/15 dark:border-white/15 bg-white/70 dark:bg-[#1C1C1E]/80 hover:border-[#0071E3]/45 dark:hover:border-[#64D2FF]/45 hover:bg-white dark:hover:bg-[#242426] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            <span className="inline-flex items-center gap-1.5 text-[#141414] dark:text-white font-semibold">
              <CalendarClock className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF] shrink-0" />
              <span>{personalCountdown ? personalCountdown.seriesName : countdown.seriesName}</span>
              <span aria-hidden="true" className="text-black/30 dark:text-white/30 font-normal">·</span>
              <span className="text-[#0071E3] dark:text-[#64D2FF]">
                {personalCountdown
                  ? personalCountdown.label
                  : `${countdown.daysUntilPaper1}d to Paper 1`}
              </span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline opacity-35">|</span>
            <span className="font-mono text-[11.5px] font-medium text-[#141414]/70 dark:text-[#A1A1A6]">
              9701 • 9702 • 9708 • 9709
            </span>
            <ArrowRight className="h-3 w-3 text-[#0071E3] dark:text-[#64D2FF] opacity-70 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all shrink-0" />
          </button>

          <h1
            id="hero-title"
            className="font-serif text-6xl sm:text-7xl md:text-8xl tracking-tight text-[#141414] dark:text-[#D4D4D8] leading-[0.96]"
          >
            <span className="relative inline-block">
              <span>Meridian CAIE</span>
              <span
                aria-hidden="true"
                className="hero-logo-sheen-overlay pointer-events-none select-none absolute inset-0 overflow-hidden"
              >
                Meridian CAIE
              </span>
            </span>
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-normal text-[#141414]/80 dark:text-[#F5F5F7]/80 tracking-tight">
            Your A-Level study workspace.
          </p>

          {/* Curved double-arc underline under "Meridian CAIE" with smooth horizontal gradient and rounded linecaps */}
          <div className="w-64 h-6 mt-1 mb-8 relative flex items-center justify-center">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 240 20" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="meridian-dawn-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0071E3" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
              <path
                d="M 6 6 Q 120 16, 234 8"
                stroke="url(#meridian-dawn-gradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-draw-underline"
              />
              <path
                d="M 18 14 Q 120 22, 222 15"
                stroke="url(#meridian-dawn-gradient)"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.75"
                className="animate-draw-underline"
                style={{ animationDelay: '0.18s' }}
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-7 text-[15px] font-medium text-white transition-all shadow-[4px_4px_0px_#141414] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.25)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
            >
              Open Vault
            </button>
            <button
              type="button"
              onClick={onPlayCambrillion}
              className="inline-flex h-12 items-center justify-center rounded-full bg-white dark:bg-[#1C1C1E] border border-[#141414]/80 dark:border-white/20 text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 px-7 text-[15px] font-medium transition-all shadow-[4px_4px_0px_#141414] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.25)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
            >
              Play Cambrillion
            </button>
          </div>
        </div>

        {/* Curved dotted "voyage route" arrow leading into the feature section */}
        <div aria-hidden="true" className="absolute bottom-1 left-1/2 -translate-x-1/2 pointer-events-none hidden md:block opacity-60">
          <svg className="w-32 h-14 text-[#0071E3] dark:text-[#64D2FF]" viewBox="0 0 120 50" fill="none">
            <path d="M 60 2 Q 40 25, 60 42 T 60 48" stroke="currentColor" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
            <polygon points="56,43 60,49 64,43" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* Full-Width Scrolling Black Marquee Ticker (#0B0C10) */}
      <div className="w-full bg-[#0B0C10] text-white py-4 border-y border-[#141414]/20 dark:border-white/15 relative z-20 flex items-center shadow-[0_4px_20px_rgba(0,0,0,0.15)] overflow-hidden">
        <div className="flex-1 overflow-hidden relative flex items-center">
          <div className="flex items-center gap-16 pr-16 whitespace-nowrap font-serif tracking-wider text-xl md:text-2xl uppercase animate-marquee">
            {[...Array(3)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="text-white not-italic">9701 CHEMISTRY</span>
                <span className="text-white/40 italic">9702 PHYSICS</span>
                <span className="text-white not-italic">9708 ECONOMICS</span>
                <span className="text-white/40 italic">9709 MATHEMATICS</span>
                <span className="text-white not-italic">2016–2026 ARCHIVE</span>
                <span className="text-white/40 italic">DAILY CAMBRILLION</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Alternating Left/Right Feature Showcase Rows */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-16 lg:space-y-24 relative z-10">
        {/* Row 1: Mark-Scheme Decoder (Text Left, Preview Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center border-b border-[#141414]/10 dark:border-white/10 pb-16 lg:pb-24">
          {/* Text Left */}
          <div className="flex flex-col items-start text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#0071E3] dark:text-[#64D2FF] font-bold mb-2">
              01 / Examiner Audit
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141414] dark:text-[#F5F5F7]">
              Mark-Scheme Decoder
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-[#141414]/80 dark:text-[#F5F5F7]/85 font-normal leading-relaxed">
              Snap your working for instant examiner-calibrated feedback.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenDecoder}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-all shadow-[3px_3px_0px_#141414] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.25)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                <span>Open Decoder</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Preview Right */}
          <div className="w-full rounded-[22px] bg-white dark:bg-[#1C1C1E] border border-[#141414]/80 dark:border-white/20 shadow-[5px_5px_0px_#141414] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.15)] p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#34C759]" />
                <span className="font-mono text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">Example · Examiner Audit</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#34C759]/15 text-[#1D7A36] dark:text-[#4DE074] font-mono text-xs font-bold">
                M1 / A1 Awarded
              </span>
            </div>
            <div className="space-y-2 font-mono text-xs text-[#141414] dark:text-zinc-200">
              <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.06] border border-black/5 dark:border-white/10">
                <div className="text-zinc-400 text-[10px] uppercase mb-1">Student Working</div>
                <p>K₂Cr₂O₇ + 4H₂SO₄ + 3CH₃CH₂OH → 2Cr³⁺ + 3CH₃COOH + 7H₂O</p>
              </div>
              <div className="p-3 rounded-xl bg-[#34C759]/10 border border-[#34C759]/30 text-[#1D7A36] dark:text-[#4DE074]">
                <div className="font-semibold mb-0.5">Examiner Verdict: Correct Stoichiometry</div>
                <p className="text-[11px] opacity-90">Oxidation state of Cr changes from +6 to +3. Correct electron-transfer species identified.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: 2016–2026 Paper Bank (Preview Left, Text Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center border-b border-[#141414]/10 dark:border-white/10 pb-16 lg:pb-24">
          {/* Preview Left */}
          <div className="order-2 lg:order-1 w-full rounded-[22px] bg-white dark:bg-[#1C1C1E] border border-[#141414]/80 dark:border-white/20 shadow-[5px_5px_0px_#141414] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.15)] p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
              <span className="font-mono text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">May/June 2026 Session</span>
              <span className="font-mono text-xs text-[#0071E3] dark:text-[#64D2FF] font-bold">9701 Chemistry</span>
            </div>
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.06] border border-black/5 dark:border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs font-bold text-[#141414] dark:text-white">9701/22/M/J/26</div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Paper 2 AS Structured · Var 2</div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  <span className="px-2 py-1 rounded bg-[#0071E3]/10 text-[#0071E3] dark:text-[#64D2FF] font-bold">QP</span>
                  <span className="px-2 py-1 rounded bg-[#0071E3]/10 text-[#0071E3] dark:text-[#64D2FF] font-bold">MS</span>
                  <span className="px-2 py-1 rounded bg-black/5 dark:bg-white/10 text-zinc-600 dark:text-zinc-300">ER</span>
                  <span className="px-2 py-1 rounded bg-black/5 dark:bg-white/10 text-zinc-600 dark:text-zinc-300">GT</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Right */}
          <div className="order-1 lg:order-2 flex flex-col items-start text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#0071E3] dark:text-[#64D2FF] font-bold mb-2">
              02 / Indexed Archive
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141414] dark:text-[#F5F5F7]">
              2016–2026 Paper Bank
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-[#141414]/80 dark:text-[#F5F5F7]/85 font-normal leading-relaxed">
              Question papers, mark schemes, examiner reports, and grade thresholds (2016–2026).
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-all shadow-[3px_3px_0px_#141414] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.25)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                <span>Browse Papers</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 3: Local PDF Workspace (Text Left, Preview Right with small paper boat peeking over top-right corner) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Left */}
          <div className="flex flex-col items-start text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#0071E3] dark:text-[#64D2FF] font-bold mb-2">
              03 / Split-Screen Reader
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141414] dark:text-[#F5F5F7]">
              Local PDF Workspace
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-[#141414]/80 dark:text-[#F5F5F7]/85 font-normal leading-relaxed">
              Read past papers split-screen.
            </p>
            <p className="mt-2 text-[13px] text-zinc-600 dark:text-zinc-400">
              Pages you send to the Decoder are uploaded for mark-scheme analysis.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-all shadow-[3px_3px_0px_#141414] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.25)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                <FileUp className="h-4 w-4" />
                <span>Drop a PDF</span>
              </button>
              {dropWarning && (
                <p role="alert" className="mt-2 text-[12px] font-medium text-[#FF3B30] dark:text-[#FF6961]">
                  {dropWarning}
                </p>
              )}
            </div>
          </div>

          {/* Preview Right with Peeking Paper Boat */}
          <div className="relative">
            {/* Small paper boat peeking over top-right corner */}
            <div aria-hidden="true" className="absolute -top-5 -right-4 z-20 pointer-events-none animate-float">
              <svg className="w-12 h-10 stroke-[#141414] dark:stroke-white fill-[#EAE8E1] dark:fill-[#1C1C1E] stroke-[1.5]" viewBox="0 0 120 80">
                <polygon points="10,50 110,50 90,70 30,70" />
                <polygon points="50,10 50,50 90,50" />
                <polygon points="70,20 70,50 105,50" opacity="0.6" />
              </svg>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`w-full rounded-[22px] bg-white dark:bg-[#1C1C1E] border border-[#141414]/80 dark:border-white/20 shadow-[5px_5px_0px_#141414] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.15)] p-6 text-left space-y-4 transition-all relative z-10 ${
                isDragging ? 'ring-2 ring-[#0071E3]' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
                <span className="font-mono text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">Dual-Pane PDF Reader</span>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">Local Device Storage</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.06] border border-black/5 dark:border-white/10 h-32 flex flex-col items-center justify-center text-center">
                  <FileUp className="h-6 w-6 text-[#0071E3] mb-1.5 opacity-80" />
                  <span className="font-medium text-xs">Question Paper PDF</span>
                </div>
                <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.06] border border-black/5 dark:border-white/10 h-32 flex flex-col items-center justify-center text-center">
                  <Sparkles className="h-6 w-6 text-[#0071E3] mb-1.5 opacity-80" />
                  <span className="font-medium text-xs">Mark Scheme / Scratchpad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preserve existing full-width dawn-to-starlight CAMBRILLION showcase exactly as is */}
      <div className="mt-16 w-full bg-[#000000] py-20 px-6 text-center text-white relative z-10 overflow-hidden overflow-x-clip border-t border-white/10" style={{ willChange: 'opacity, transform', transform: 'translate3d(0,0,0)' }}>
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF9F0A] font-bold mb-3">
            Odyssey Challenge Mode
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl tracking-tight text-white">
            CAMBRILLION
          </h2>
          <p className="mt-3 text-lg sm:text-xl text-zinc-300 max-w-xl">
            One daily syllabus challenge. Sail to The Prime Meridian.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onPlayCambrillion}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-7 text-[15px] font-medium text-white transition-all shadow-[3px_3px_0px_rgba(255,255,255,0.3)] cursor-pointer"
            >
              Play Daily 7
            </button>
          </div>
        </div>

        <div className="mt-12 w-full max-w-5xl mx-auto">
          <DeferredSlot fallbackClassName="w-full h-[220px] rounded-[20px] bg-white/[0.05]">
            <LazyCambrillionPreview />
          </DeferredSlot>
        </div>
      </div>

      {/* Editorial Footer with oversized MERIDIAN watermark & 4-column link grid */}
      <footer className="relative w-full bg-[#141414] text-white pt-20 pb-12 px-6 overflow-hidden overflow-x-clip border-t border-white/10">
        {/* Massive edge-to-edge faint MERIDIAN watermark */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 flex items-end justify-center pointer-events-none select-none overflow-hidden leading-none z-0"
        >
          <span className="font-display font-black text-[15vw] tracking-tighter text-white/[0.05] whitespace-nowrap translate-y-[18%]" style={{ lineHeight: 0.8 }}>
            MERIDIAN
          </span>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10 text-left mb-16">
          {/* Col 1: Workspaces */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">Workspaces</div>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>
                <button type="button" onClick={onOpenWorkspace} className="hover:text-white transition-colors cursor-pointer">
                  Resource Vault
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDecoder} className="hover:text-white transition-colors cursor-pointer">
                  Mark-Scheme Decoder
                </button>
              </li>
              <li>
                <button type="button" onClick={onPlayCambrillion} className="hover:text-white transition-colors cursor-pointer">
                  Cambrillion Odyssey
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenVaultSection('local_pdf')} className="hover:text-white transition-colors cursor-pointer">
                  Local PDF Workspace
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Syllabi */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">Syllabi (2016–2026)</div>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>
                <button type="button" onClick={() => { onSelectSubject('9701'); onOpenVaultSection('paperbank'); }} className="hover:text-white transition-colors cursor-pointer">
                  9701 Chemistry
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onSelectSubject('9702'); onOpenVaultSection('paperbank'); }} className="hover:text-white transition-colors cursor-pointer">
                  9702 Physics
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onSelectSubject('9708'); onOpenVaultSection('paperbank'); }} className="hover:text-white transition-colors cursor-pointer">
                  9708 Economics
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onSelectSubject('9709'); onOpenVaultSection('paperbank'); }} className="hover:text-white transition-colors cursor-pointer">
                  9709 Mathematics
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Tools */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">Study Tools</div>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>
                <button type="button" onClick={onOpenTopicals} className="hover:text-white transition-colors cursor-pointer">
                  Topicals Archive
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenSyllabus} className="hover:text-white transition-colors cursor-pointer">
                  Syllabus Chapter Traps
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDecoder} className="hover:text-white transition-colors cursor-pointer">
                  Examiner Audit
                </button>
              </li>
              <li>
                <button type="button" onClick={onPlayCambrillion} className="hover:text-white transition-colors cursor-pointer">
                  Daily 7 Challenge
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Project */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">Project</div>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>
                <span className="text-zinc-400">Meridian CAIE v2.5</span>
              </li>
              <li>
                <span className="text-zinc-400">AS &amp; A Level Workspace</span>
              </li>
              <li>
                <span className="text-zinc-400">Not affiliated with Cambridge International</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 relative z-10">
          <div>Meridian CAIE • Built for 9701, 9702, 9708 &amp; 9709</div>
          <div>Not affiliated with Cambridge International</div>
        </div>
      </footer>
    </div>
  );
}
