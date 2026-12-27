import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileUp,
  CheckCircle2,
  XCircle,
  Camera,
  Sparkles,
  ArrowRight,
  Diamond,
  Lock,
  Search,
  CalendarClock,
  Layers,
} from 'lucide-react';
import { getDailySeedDate } from '../../utils/krillionLogic';
import {
  getNextExamCountdown,
  getSimulatedLiveStudentCount,
} from '../../utils/examCountdown';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import type { SubjectCode } from '../../types/caie';

interface HeroLandingViewProps {
  activeSubject: SubjectCode;
  onOpenWorkspace: () => void;
  onOpenTopicals: () => void;
  onOpenDecoder: () => void;
  onPlayCambrillion: () => void;
  onDropPdfFiles: (files: File[]) => void;
  onOpenCommandPalette: () => void;
}

const HERO_SUBJECT_EXAMPLES: Record<
  SubjectCode,
  {
    fileExample: string;
    cambrillionFormula: string;
    m1Reason: string;
    a1Reason: string;
    marksLabel: string;
  }
> = {
  '9701': {
    fileExample: 'e.g. 9701_m24_qp_22.pdf',
    cambrillionFormula: '[Cu(NH₃)₄(H₂O)₂]²⁺',
    m1Reason: 'Correct lone-pair curly arrow origin',
    a1Reason: 'Missing “delocalised electrons”',
    marksLabel: '2/3 marks',
  },
  '9702': {
    fileExample: 'e.g. 9702_m24_qp_22.pdf',
    cambrillionFormula: 'fₒ = fₛ v / (v ± vₛ)',
    m1Reason: 'Decomposed force to kg m s⁻²',
    a1Reason: 'Left answer as derived unit Pa s',
    marksLabel: '2/3 marks',
  },
  '9708': {
    fileExample: 'e.g. 9708_m24_qp_22.pdf',
    cambrillionFormula: 'PED = %ΔQd / %ΔP',
    m1Reason: 'Linked elastic demand to substitutes',
    a1Reason: 'Missing “ceteris paribus” condition',
    marksLabel: '2/3 marks',
  },
  '9709': {
    fileExample: 'e.g. 9709_m24_qp_12.pdf',
    cambrillionFormula: 'S∞ = a / (1 − r)',
    m1Reason: 'Substituted correct y and limits',
    a1Reason: 'Omitted π in volume π∫ y² dx',
    marksLabel: '2/3 marks',
  },
};

const SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 32,
  mass: 0.9,
};

const HOVER_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 28,
};

export function HeroLandingView({
  activeSubject,
  onOpenWorkspace,
  onOpenTopicals,
  onOpenDecoder,
  onPlayCambrillion,
  onDropPdfFiles,
  onOpenCommandPalette,
}: HeroLandingViewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dropWarning, setDropWarning] = useState<string | null>(null);
  const [liveCount, setLiveCount] = useState(() => getSimulatedLiveStudentCount());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const seedDate = getDailySeedDate();
  const countdown = useMemo(() => getNextExamCountdown(), []);
  const subjectExample = HERO_SUBJECT_EXAMPLES[activeSubject];

  useEffect(() => {
    const id = window.setInterval(() => {
      setLiveCount(getSimulatedLiveStudentCount());
    }, 18000);
    return () => window.clearInterval(id);
  }, []);

  const handleFiles = (raw: File[]) => {
    setDropWarning(null);
    const pdfs = raw.filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (pdfs.length === 0) {
      setDropWarning('Please drop a .pdf past paper file.');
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
    <div className="flex-1 min-h-0 flex flex-col justify-center items-center py-5 lg:py-3 relative">
      {/* Subtle luminous radial backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-12 h-[560px] opacity-75 dark:opacity-45"
        style={{
          background:
            'radial-gradient(58% 52% at 50% 16%, rgba(0,113,227,0.16) 0%, rgba(100,210,255,0.08) 42%, rgba(255,255,255,0) 76%)',
        }}
      />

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
      />

      {/* Centered Hero Copy & CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
        className="relative z-10 flex flex-col items-center text-center max-w-[820px] mx-auto px-2"
      >
        {/* Live Exam Session Countdown + Student Pulse Pill */}
        <div className="liquid-glass-pill inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full px-4 py-1.5 text-[11.5px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums mb-5">
          <span className="inline-flex items-center gap-1.5 text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold">
            <CalendarClock className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF]" />
            <span>{countdown.seriesName}</span>
            <span className="text-[#8E8E93] font-normal">•</span>
            <span className="text-[#0071E3] dark:text-[#64D2FF]">
              {countdown.daysUntilPaper1}d to Paper 1
            </span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline opacity-30">
            |
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#30D158] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34C759] dark:bg-[#30D158]" />
            </span>
            <span>
              <strong className="font-semibold text-[#1D1D1F] dark:text-white">{liveCount}</strong>{' '}
              students grinding 9701–9709 today
            </span>
          </span>
        </div>

        <h1 className="font-display text-[40px] sm:text-[56px] lg:text-[66px] font-bold tracking-[-0.038em] leading-[1.06] text-[#1D1D1F] dark:text-[#F5F5F7]">
          Your A-Level workspace.
          <span className="block pb-[0.14em] -mb-[0.14em] leading-[1.12] bg-gradient-to-b from-[#1D1D1F] via-[#3A3A3C] to-[#6E6E73] dark:from-[#FFFFFF] dark:via-[#E5E5EA] dark:to-[#8E8E93] bg-clip-text text-transparent">
            Reimagined.
          </span>
        </h1>

        <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.48] text-[#6E6E73] dark:text-[#98989D] max-w-[600px] font-normal tracking-[-0.012em]">
          Drop your own past paper PDFs, decode strict Cambridge mark schemes with AI, and test your syllabus depth in Cambrillion.
        </p>

        <div className="mt-6 flex flex-wrap items-start justify-center gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={HOVER_SPRING}
            onClick={onOpenWorkspace}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 text-[14.5px] font-semibold text-white shadow-[0_8px_22px_rgba(0,113,227,0.34),inset_0_1px_1px_rgba(255,255,255,0.42)] hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Open Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={HOVER_SPRING}
              onClick={onPlayCambrillion}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] border border-white/15 dark:border-white/70 px-6 text-[14.5px] font-semibold shadow-[0_10px_24px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <Diamond className="h-4 w-4 text-[#64D2FF] dark:text-[#0071E3]" />
              <span>Play Today&apos;s Cambrillion</span>
            </motion.button>
            <span className="mt-1.5 text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] leading-tight">
              Daily syllabus quiz game
            </span>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={HOVER_SPRING}
            onClick={onOpenCommandPalette}
            className="liquid-glass-pill inline-flex h-11 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Jump to chapter...</span>
            <kbd className="rounded-md bg-black/[0.06] dark:bg-white/[0.12] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#1D1D1F] dark:text-white">
              ⌘K
            </kbd>
          </motion.button>
        </div>
      </motion.div>

      {/* 3-Card High-Contrast Apple Liquid Glass Bento Strip (Above the Fold) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.08 }}
        className="relative z-10 w-full max-w-[1180px] mx-auto mt-6 lg:mt-7 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 px-1 items-stretch"
      >
        {/* Card 1 — Drop Any PDF (Liquid Glass Light Card) */}
        <LiquidGlassCard
          as="div"
          variant="light"
          hoverLift
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`group rounded-[26px] p-5 flex flex-col justify-between min-h-[228px] cursor-pointer transition-shadow hover:shadow-[0_20px_46px_-12px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_24px_52px_-12px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
            isDragging ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF]' : ''
          }`}
        >
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0071E3] dark:text-[#64D2FF]">
                Drop Any PDF
              </span>
              <h2 className="mt-1 font-display text-[19.5px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                Split-Screen Reader
              </h2>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 border border-[#0071E3]/15 dark:border-[#64D2FF]/25 text-[#0071E3] dark:text-[#64D2FF] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.7)] shrink-0">
              <FileUp className="h-4 w-4" />
            </span>
          </div>

          <div
            className={`relative z-10 mt-4 rounded-[18px] border-[1.5px] border-dashed px-4 py-4 text-center transition-colors ${
              isDragging
                ? 'border-[#0071E3] bg-[#0071E3]/10'
                : 'border-black/[0.11] dark:border-white/[0.16] bg-white/45 dark:bg-white/[0.04] backdrop-blur-md group-hover:border-[#0071E3]/45'
            }`}
          >
            <div className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              {isDragging ? 'Release to open PDF' : 'Drag a past paper .pdf here'}
            </div>
            <div className="mt-1 text-[11px] text-[#8E8E93] font-mono">
              {subjectExample.fileExample}
            </div>
            {dropWarning && (
              <div className="mt-1.5 text-[11px] font-medium text-[#FF3B30] dark:text-[#FF453A]">
                {dropWarning}
              </div>
            )}
          </div>

          <div className="relative z-10 mt-3.5 flex items-center justify-between text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
            <span className="inline-flex items-center gap-1">
              <Lock className="h-3 w-3" />
              <span>100% local · Zero upload</span>
            </span>
            <span className="font-semibold text-[#0071E3] dark:text-[#64D2FF] group-hover:translate-x-0.5 transition-transform">
              Browse →
            </span>
          </div>
        </LiquidGlassCard>

        {/* Card 2 (CENTER FEATURED) — Space-Black Cambrillion Pro Prism Card */}
        <LiquidGlassCard
          as="button"
          type="button"
          variant="prism"
          hoverLift
          onClick={onPlayCambrillion}
          className="group rounded-[26px] p-5 text-left flex flex-col justify-between min-h-[228px] text-white cursor-pointer hover:shadow-[0_28px_68px_-12px_rgba(0,113,227,0.34)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D2FF]"
        >
          {/* Ambient iridescent diamond / Apple Blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-14 h-56 w-56 rounded-full opacity-80 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle, rgba(100,210,255,0.48) 0%, rgba(0,113,227,0.32) 45%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full opacity-65 blur-3xl transition-opacity duration-300 group-hover:opacity-95"
            style={{
              background:
                'radial-gradient(circle, rgba(191,90,242,0.42) 0%, rgba(94,92,230,0.24) 50%, transparent 75%)',
            }}
          />

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64D2FF]">
                <span>Cambrillion Daily</span>
                <span className="text-white/30">·</span>
                <span className="text-[#FFD60A]">Featured</span>
              </span>
              <h2 className="mt-1 font-display text-[17.5px] xl:text-[19.5px] font-bold tracking-tight leading-snug text-white">
                Sail to The Prime Meridian
              </h2>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.12] border border-white/25 text-[#64D2FF] shadow-[0_0_24px_rgba(100,210,255,0.38),inset_0_1px_0.5px_rgba(255,255,255,0.38)] shrink-0">
              <Diamond className="h-4 w-4" />
            </span>
          </div>

          <div className="relative z-10 mt-4 rounded-[18px] bg-white/[0.065] backdrop-blur-md border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] p-3.5 space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[12px] font-semibold text-white/95 truncate">
                {subjectExample.cambrillionFormula}
              </span>
              <span className="font-display text-[21px] font-bold bg-gradient-to-r from-[#64D2FF] via-[#BF5AF2] to-[#FFD60A] bg-clip-text text-transparent tabular-nums leading-none shrink-0">
                100 pts
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/[0.12] overflow-hidden">
              <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#64D2FF] via-[#0A84FF] to-[#BF5AF2] shadow-[0_0_14px_rgba(100,210,255,0.7)]" />
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/65 tabular-nums">
              <span>6 waypoints · 7 prompts</span>
              <span className="font-semibold text-white">0 → 700 pts</span>
            </div>
          </div>

          <div className="relative z-10 mt-3.5 flex items-center justify-between text-[11.5px] text-white/65">
            <span className="tabular-nums">Daily seed · {seedDate}</span>
            <span className="font-semibold text-[#64D2FF] group-hover:translate-x-0.5 transition-transform">
              Set Sail →
            </span>
          </div>
        </LiquidGlassCard>

        {/* Card 3 — AI Mark-Scheme Decoder (Liquid Glass Light Card) */}
        <LiquidGlassCard
          as="button"
          type="button"
          variant="light"
          hoverLift
          onClick={onOpenDecoder}
          className="group rounded-[26px] p-5 text-left flex flex-col justify-between min-h-[228px] cursor-pointer hover:shadow-[0_20px_46px_-12px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_24px_52px_-12px_rgba(0,0,0,0.65)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
        >
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#248A3D] dark:text-[#30D158]">
                AI Mark-Scheme Decoder
              </span>
              <h2 className="mt-1 font-display text-[19.5px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                Strict M1 / A1 Auditing
              </h2>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#34C759]/12 dark:bg-[#30D158]/20 border border-[#34C759]/20 dark:border-[#30D158]/30 text-[#248A3D] dark:text-[#30D158] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] shrink-0">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>

          <div className="relative z-10 mt-4 rounded-[18px] bg-white/55 dark:bg-white/[0.045] backdrop-blur-md border border-white/75 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none p-3 space-y-2">
            <div className="flex items-center gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#34C759]/14 dark:bg-[#30D158]/20 border border-[#34C759]/25 px-1.5 py-0.5 font-mono font-bold text-[#1D7A36] dark:text-[#4DE074] text-[10.5px] shrink-0">
                <CheckCircle2 className="h-3 w-3" />
                M1
              </span>
              <span className="text-[#1D1D1F] dark:text-[#E5E5EA] truncate">
                {subjectExample.m1Reason}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF3B30]/12 dark:bg-[#FF453A]/18 border border-[#FF3B30]/25 px-1.5 py-0.5 font-mono font-bold text-[#C62828] dark:text-[#FF6961] text-[10.5px] shrink-0">
                <XCircle className="h-3 w-3" />
                A1
              </span>
              <span className="text-[#6E6E73] dark:text-[#98989D] truncate">
                {subjectExample.a1Reason}
              </span>
            </div>
            <div className="pt-1.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-[#6E6E73] dark:text-[#98989D]">
              <span className="inline-flex items-center gap-1">
                <Camera className="h-3 w-3" />
                <span>Photo &amp; crop scan ready</span>
              </span>
              <span className="font-mono font-semibold text-[#1D1D1F] dark:text-white tabular-nums">
                {subjectExample.marksLabel}
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-3.5 flex items-center justify-between text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
            <span>Catches exact examiner buzzwords</span>
            <span className="font-semibold text-[#0071E3] dark:text-[#64D2FF] group-hover:translate-x-0.5 transition-transform">
              Open →
            </span>
          </div>
        </LiquidGlassCard>
      </motion.div>

      {/* Quick-launch Practice Topicals pill on Bento strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.14 }}
        className="relative z-10 mt-4 flex items-center justify-center"
      >
        <button
          type="button"
          onClick={onOpenTopicals}
          className="liquid-glass-pill group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3]/45 dark:hover:border-[#0A84FF]/50 transition-all whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
        >
          <Layers className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF]" />
          <span className="font-semibold">Practice Topicals</span>
          <span className="text-[#6E6E73] dark:text-[#98989D] hidden sm:inline">
            · Chapter-by-chapter {activeSubject} questions
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF] group-hover:translate-x-0.5 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}
