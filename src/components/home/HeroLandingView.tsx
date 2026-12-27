import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import { FULL_PAPER_BANK, PAPER_BANK_BY_SUBJECT } from '../../lib/paper-bank';
import { getNextExamCountdown } from '../../utils/examCountdown';
import type { VaultSection } from '../vault/ResourceVault';
import type { SubjectCode } from '../../types/caie';

const LazyDecoderPreview = React.lazy(() =>
  import('./HomeShowcasePreviews').then((m) => ({ default: m.DecoderShowcasePreview }))
);

const LazyCambrillionPreview = React.lazy(() =>
  import('./HomeShowcasePreviews').then((m) => ({ default: m.CambrillionHorizonPreview }))
);

const LazyPaperBankPreview = React.lazy(() =>
  import('./HomeShowcasePreviews').then((m) => ({ default: m.PaperBankShowcasePreview }))
);

const LazyLocalPdfPreview = React.lazy(() =>
  import('./HomeShowcasePreviews').then((m) => ({ default: m.LocalPdfShowcasePreview }))
);

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const VAULT_TABS: Array<{ id: VaultSection; label: string }> = [
  { id: 'paperbank', label: 'Paper Bank (2016–2026)' },
  { id: 'topicals', label: 'Topicals' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'local_pdf', label: 'Local PDF Workspace' },
];

interface HeroLandingViewProps {
  activeSubject: SubjectCode;
  onSelectSubject: (code: SubjectCode) => void;
  onOpenWorkspace: () => void;
  onOpenVaultSection: (section: VaultSection, topicId?: string) => void;
  onOpenTopicals: () => void;
  onOpenDecoder: () => void;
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
  activeSubject,
  onSelectSubject,
  onOpenWorkspace,
  onOpenVaultSection,
  onOpenDecoder,
  onPlayCambrillion,
  onDropPdfFiles,
}: HeroLandingViewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dropWarning, setDropWarning] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const countdown = useMemo(() => getNextExamCountdown(), []);
  const totalChapters = useMemo(
    () => SUBJECT_ORDER.reduce((sum, code) => sum + SUBJECTS[code].topics.length, 0),
    []
  );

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
    <div className="w-full bg-white dark:bg-[#0D0D10] text-[#1D1D1F] dark:text-[#F5F5F7]">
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

      {/* 1. Three Full-Bleed Stacked Showcase Banners (12px white gaps) */}
      <div className="flex flex-col gap-3 bg-white dark:bg-[#0D0D10]">
        {/* Banner 1 — Light #F5F5F7: Main Workspace */}
        <section
          aria-labelledby="home-banner-workspace"
          className="relative w-full min-h-[520px] md:min-h-[600px] bg-[#F5F5F7] dark:bg-[#1C1C1E] flex flex-col items-center justify-between pt-14 pb-10 px-6 text-center overflow-hidden gap-10"
        >
          {/* Soft blue radial atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(0, 113, 227, 0.10), transparent 70%)',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            {/* Floating frosted status pill with real countdown & all 4 subject codes */}
            <div className="liquid-glass-pill inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-4 py-1.5 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums mb-5">
              <span className="inline-flex items-center gap-1.5 text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold">
                <CalendarClock className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#64D2FF] shrink-0" />
                <span>{countdown.seriesName}</span>
                <span aria-hidden="true" className="text-[#8E8E93] font-normal">·</span>
                <span className="text-[#0071E3] dark:text-[#64D2FF]">
                  {countdown.daysUntilPaper1}d to Paper 1
                </span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline opacity-35">|</span>
              <span className="font-mono text-[11.5px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                9701 • 9702 • 9708 • 9709
              </span>
            </div>

            <h1
              id="home-banner-workspace"
              className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
            >
              Meridian CAIE
            </h1>
            <p className="mt-3 text-xl md:text-2xl font-normal text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 tracking-tight">
              Your A-Level study workspace.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] dark:focus-visible:ring-offset-[#1C1C1E]"
              >
                Open Vault
              </button>
              <button
                type="button"
                onClick={onPlayCambrillion}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#0071E3] text-[#0071E3] dark:text-[#64D2FF] dark:border-[#64D2FF] hover:bg-[#0071E3]/[0.07] dark:hover:bg-[#64D2FF]/[0.1] px-6 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] dark:focus-visible:ring-offset-[#1C1C1E]"
              >
                Play Cambrillion
              </button>
            </div>
          </div>

          {/* Crisp Framed UI Preview Card: Balanced 4-Subject Overview */}
          <div className="relative z-10 w-full max-w-[820px] mx-auto rounded-[20px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden text-left">
            {/* Overview Header Row */}
            <div className="px-4 sm:px-5 py-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC] dark:bg-[#242426] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <div className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                4-Subject Overview
              </div>
              <div className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums whitespace-nowrap">
                {FULL_PAPER_BANK.length.toLocaleString()} indexed papers (2016–2026) · {totalChapters} chapters
              </div>
            </div>

            {/* Real Vault Segmented Tabs */}
            <div className="px-4 sm:px-5 pt-3.5 pb-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-black/[0.05] dark:border-white/[0.07]">
              {VAULT_TABS.map((tab, index) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onOpenVaultSection(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                    index === 0
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#64D2FF]'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Equal 4-Subject Real Counts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-black/[0.06] dark:divide-white/[0.08] sm:divide-y-0 sm:gap-px bg-black/[0.05] dark:bg-white/[0.08]">
              {SUBJECT_ORDER.map((code) => {
                const meta = SUBJECTS[code];
                const paperCount = PAPER_BANK_BY_SUBJECT[code].length;
                const chapterCount = meta.topics.length;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      onSelectSubject(code);
                      onOpenVaultSection('paperbank');
                    }}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left bg-white dark:bg-[#2C2C2E] hover:bg-[#F5F8FC] dark:hover:bg-[#343438] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071E3]"
                  >
                    <div className="min-w-0 flex items-baseline gap-2.5">
                      <span className="font-mono text-[12.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] tabular-nums shrink-0">
                        {code}
                      </span>
                      <span className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                        {meta.name}
                      </span>
                    </div>
                    <div className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums whitespace-nowrap shrink-0">
                      {paperCount} papers · {chapterCount} ch
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Banner 2 — Light #F5F5F7: Mark-Scheme Decoder */}
        <section
          aria-labelledby="home-banner-decoder"
          className="w-full min-h-[520px] md:min-h-[600px] bg-[#F5F5F7] dark:bg-[#1C1C1E] flex flex-col items-center justify-between pt-14 pb-10 px-6 text-center overflow-hidden gap-10"
        >
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <h2
              id="home-banner-decoder"
              className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
            >
              Mark-Scheme Decoder
            </h2>
            <p className="mt-3 text-xl md:text-2xl font-normal text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 tracking-tight">
              Snap your working for instant AI marking feedback.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenDecoder}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] dark:focus-visible:ring-offset-[#1C1C1E]"
              >
                Open Decoder
              </button>
            </div>
          </div>

          <DeferredSlot fallbackClassName="w-full max-w-[780px] h-[220px] rounded-[20px] bg-black/[0.04] dark:bg-white/[0.06]">
            <LazyDecoderPreview />
          </DeferredSlot>
        </section>

        {/* Banner 3 — Full-Bleed Space Black #000000: Cambrillion */}
        <section
          aria-labelledby="home-banner-cambrillion"
          className="w-full min-h-[520px] md:min-h-[600px] bg-[#000000] flex flex-col items-center justify-between pt-14 pb-10 px-6 text-center overflow-hidden gap-10"
        >
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <h2
              id="home-banner-cambrillion"
              className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.06]"
            >
              CAMBRILLION
            </h2>
            <p className="mt-3 text-xl md:text-2xl font-normal text-zinc-300 tracking-tight">
              One daily syllabus challenge. Sail to The Prime Meridian.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onPlayCambrillion}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-6 text-[15px] font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Play Daily 7
              </button>
            </div>
          </div>

          <DeferredSlot fallbackClassName="w-full max-w-[980px] h-[220px] md:h-[250px] rounded-[20px] bg-white/[0.05]">
            <LazyCambrillionPreview />
          </DeferredSlot>
        </section>
      </div>

      {/* 2. 2-Column 50/50 Feature Grid separated by crisp 12px white gaps */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 bg-white dark:bg-[#0D0D10]">
        {/* Tile 1 — Paper Bank */}
        <section
          aria-labelledby="home-tile-paperbank"
          className="min-h-[460px] bg-[#F5F5F7] dark:bg-[#1C1C1E] pt-12 pb-8 px-6 flex flex-col items-center justify-between text-center gap-8"
        >
          <div className="max-w-md mx-auto flex flex-col items-center">
            <h2
              id="home-tile-paperbank"
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              Paper Bank
            </h2>
            <p className="mt-2.5 text-[17px] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
              2016–2026 QP, MS, ER &amp; GT links in one click.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-5 text-[14.5px] font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] dark:focus-visible:ring-offset-[#1C1C1E]"
              >
                Browse Papers
              </button>
            </div>
          </div>

          <DeferredSlot fallbackClassName="w-full max-w-[480px] h-[148px] rounded-[18px] bg-black/[0.04] dark:bg-white/[0.06]">
            <LazyPaperBankPreview />
          </DeferredSlot>
        </section>

        {/* Tile 2 — Local PDF Workspace */}
        <section
          aria-labelledby="home-tile-localpdf"
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`min-h-[460px] bg-[#F5F5F7] dark:bg-[#1C1C1E] pt-12 pb-8 px-6 flex flex-col items-center justify-between text-center gap-8 transition-shadow ${
            isDragging ? 'ring-2 ring-inset ring-[#0071E3]' : ''
          }`}
        >
          <div className="max-w-md mx-auto flex flex-col items-center">
            <h2
              id="home-tile-localpdf"
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              Local PDF Workspace
            </h2>
            <p className="mt-2.5 text-[17px] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
              Read past papers split-screen.
            </p>
            <p className="mt-1.5 text-[12.5px] leading-snug text-[#6E6E73] dark:text-[#A1A1A6] max-w-sm">
              PDFs open on your device. Pages you send to the Decoder are uploaded for AI marking.
            </p>
            <div className="mt-5 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-5 text-[14.5px] font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] dark:focus-visible:ring-offset-[#1C1C1E]"
              >
                {isDragging ? 'Release PDF to Open' : 'Drop a PDF'}
              </button>
              {dropWarning && (
                <p role="alert" className="text-[12px] font-medium text-[#FF3B30] dark:text-[#FF6961]">
                  {dropWarning}
                </p>
              )}
            </div>
          </div>

          <DeferredSlot fallbackClassName="w-full max-w-[480px] h-[168px] rounded-[18px] bg-black/[0.04] dark:bg-white/[0.06]">
            <LazyLocalPdfPreview />
          </DeferredSlot>
        </section>
      </div>

      {/* 3. Minimal Clean Footer */}
      <footer className="mt-3 w-full bg-[#F5F5F7] dark:bg-[#1C1C1E] py-6 px-6 text-center">
        <p className="text-[12.5px] text-[#6E6E73] dark:text-[#A1A1A6]">
          Meridian CAIE • Built for 9701, 9702, 9708 &amp; 9709 • Not affiliated with Cambridge International
        </p>
      </footer>
    </div>
  );
}
