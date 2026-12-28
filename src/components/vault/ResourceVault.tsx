import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  ScanText,
  ChevronDown,
  FileUp,
} from 'lucide-react';
import { FULL_PAPER_BANK, PAPER_BANK_BY_SUBJECT } from '../../lib/paper-bank';
import { PAST_PAPERS } from '../../data/papers';
import { SUBJECTS } from '../../data/subjects';
import type {
  ExamSession,
  PaperQuestion,
  PastPaper,
  RecentLocalPdf,
  SubjectCode,
  SyllabusTopic,
  VaultFilters,
} from '../../types/caie';
import {
  computeDifficultyTier,
  computeThresholdPct,
  filterPapers,
} from '../../utils/caieLogic';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { SyllabusTopicDrawer } from '../syllabus/SyllabusTopicDrawer';
import { SplitReaderModal } from './SplitReaderModal';
import { LocalPdfWorkspace } from './LocalPdfWorkspace';
import { PaperBankView } from './PaperBankView';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';

export type VaultSection = 'paperbank' | 'topicals' | 'local_pdf';

export interface VaultJumpRequest {
  section?: VaultSection;
  topicId?: string;
  openLocalPdfModal?: boolean;
  reqId: number;
}

interface ResourceVaultProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  onSelectSubject: (code: SubjectCode) => void;
  bookmarkedPaperIds: string[];
  recentLocalPdfs: RecentLocalPdf[];
  localPdfScratchpads: Record<string, string>;
  jumpRequest?: VaultJumpRequest | null;
  initialLocalPdfFiles?: File[] | null;
  onClearInitialLocalPdfFiles?: () => void;
  onToggleBookmark: (paperId: string) => void;
  onSendToDecoder: (question: PaperQuestion, paper: PastPaper) => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onLogRecentPdf: (entry: RecentLocalPdf) => void;
  onClearRecentPdfs: () => void;
  onSaveLocalPdfScratchpad: (paperKey: string, text: string) => void;
  onRecordWeakTopic: (
    topicId: string,
    subject: SubjectCode,
    marksEarned: number,
    marksAvailable: number
  ) => void;
  onPaperCompleted?: (paperId: string) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
}

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SESSIONS: Array<'ALL' | ExamSession> = [
  'ALL',
  'Feb/March',
  'May/June',
  'Oct/Nov',
];

const YEARS = ['ALL', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

const SUBJECT_ITEMS: ReadonlyArray<SegmentedPillItem<SubjectCode>> = SUBJECT_ORDER.map(
  (code) => ({
    id: code,
    label: (
      <>
        <span className="font-mono text-[11px] sm:text-[11.5px] opacity-80">
          {code}
        </span>
        <span>{SUBJECTS[code].name}</span>
      </>
    ),
  })
);

const VAULT_TAB_ITEMS: ReadonlyArray<SegmentedPillItem<VaultSection>> = [
  { id: 'paperbank', label: 'Paper Bank (2016–2026)' },
  { id: 'topicals', label: 'Topicals' },
  { id: 'local_pdf', label: 'Local PDF Workspace' },
];

export const ResourceVault = memo(function ResourceVault({
  activeSubject,
  isActive = true,
  onSelectSubject,
  bookmarkedPaperIds,
  recentLocalPdfs,
  localPdfScratchpads,
  jumpRequest,
  initialLocalPdfFiles,
  onClearInitialLocalPdfFiles,
  onToggleBookmark,
  onSendToDecoder,
  onOpenDecoderPrefill,
  onLogRecentPdf,
  onClearRecentPdfs,
  onSaveLocalPdfScratchpad,
  onRecordWeakTopic,
  onPaperCompleted,
  onLaunchCambrillionPack,
}: ResourceVaultProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [vaultSection, setVaultSection] = useState<VaultSection>(
    initialLocalPdfFiles && initialLocalPdfFiles.length > 0
      ? 'local_pdf'
      : jumpRequest?.topicId
        ? 'topicals'
        : jumpRequest?.section ?? 'paperbank'
  );
  const [topicalMode, setTopicalMode] = useState<'questions' | 'annotated'>('questions');
  const [selectedSyllabusTopic, setSelectedSyllabusTopic] = useState<SyllabusTopic | null>(null);
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [sessionFilter, setSessionFilter] = useState<'ALL' | ExamSession>('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [variantFilter, setVariantFilter] = useState('ALL');
  const [topicFilter, setTopicFilter] = useState(jumpRequest?.topicId || 'ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [localPdfOpen, setLocalPdfOpen] = useState(
    Boolean(
      (initialLocalPdfFiles && initialLocalPdfFiles.length > 0) ||
        jumpRequest?.openLocalPdfModal
    )
  );

  const [readerState, setReaderState] = useState<{
    paper: PastPaper;
    tab: 'ms' | 'er' | 'scratchpad';
  } | null>(null);

  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);
  const lastJumpReqIdRef = useRef<number>(jumpRequest?.reqId ?? 0);
  const handleOpenLocalPdf = useCallback(() => setLocalPdfOpen(true), []);

  // Sync subject-bound filters synchronously during render to avoid a double-render/commit pass
  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setComponentFilter('ALL');
    setTopicFilter('ALL');
    setSelectedSyllabusTopic(null);
    setReaderState(null);
  }

  // Apply explicit navigation jumps (Topicals topic jump, Hero section link, Decoder -> Local PDF)
  useEffect(() => {
    if (!jumpRequest || jumpRequest.reqId === lastJumpReqIdRef.current) return;
    lastJumpReqIdRef.current = jumpRequest.reqId;
    if (jumpRequest.topicId) {
      setTopicalMode('questions');
      setTopicFilter(jumpRequest.topicId);
      setVaultSection('topicals');
    } else if (jumpRequest.section) {
      setTopicFilter('ALL');
      setVaultSection(jumpRequest.section);
    }
    if (jumpRequest.openLocalPdfModal) {
      setLocalPdfOpen(true);
    }
    setSelectedSyllabusTopic(null);
  }, [jumpRequest]);

  // Open Local PDF modal immediately if files were handed off while Vault is already mounted
  useEffect(() => {
    if (initialLocalPdfFiles && initialLocalPdfFiles.length > 0) {
      setVaultSection('local_pdf');
      setLocalPdfOpen(true);
    }
  }, [initialLocalPdfFiles]);

  const filters: VaultFilters = useMemo(
    () => ({
      subject: activeSubject,
      component: componentFilter,
      session: sessionFilter,
      year: yearFilter,
      variant: variantFilter,
      topicId: vaultSection === 'topicals' && topicalMode === 'questions' ? topicFilter : 'ALL',
      bookmarkedOnly,
      searchQuery,
    }),
    [
      activeSubject,
      componentFilter,
      sessionFilter,
      yearFilter,
      variantFilter,
      vaultSection,
      topicalMode,
      topicFilter,
      bookmarkedOnly,
      searchQuery,
    ]
  );

  const filteredPapers = useMemo(() => {
    if (vaultSection !== 'topicals' || topicalMode !== 'annotated') return [];
    return filterPapers(PAST_PAPERS, filters, bookmarkedPaperIds);
  }, [vaultSection, topicalMode, filters, bookmarkedPaperIds]);

  const topicalQuestions = useMemo(() => {
    if (vaultSection !== 'topicals' || topicalMode !== 'questions') return [];
    const items: Array<{ paper: PastPaper; question: PaperQuestion }> = [];
    const qLower = searchQuery.trim().toLowerCase();
    for (const paper of PAST_PAPERS) {
      if (paper.subject !== activeSubject) continue;
      for (const q of paper.questions) {
        if (topicFilter !== 'ALL' && q.topicId !== topicFilter) continue;
        if (
          qLower &&
          !q.prompt.toLowerCase().includes(qLower) &&
          !paper.paperCode.toLowerCase().includes(qLower)
        ) {
          continue;
        }
        items.push({ paper, question: q });
      }
    }
    return items;
  }, [vaultSection, topicalMode, activeSubject, topicFilter, searchQuery]);

  const resetFilters = () => {
    setComponentFilter('ALL');
    setSessionFilter('ALL');
    setYearFilter('ALL');
    setVariantFilter('ALL');
    setTopicFilter('ALL');
    setBookmarkedOnly(false);
    setSearchQuery('');
  };

  const hasActiveFilters =
    componentFilter !== 'ALL' ||
    sessionFilter !== 'ALL' ||
    yearFilter !== 'ALL' ||
    variantFilter !== 'ALL' ||
    topicFilter !== 'ALL' ||
    bookmarkedOnly ||
    searchQuery.trim().length > 0;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* 4-Subject Liquid Glass Floating-Lens Dock */}
      <div className="shrink-0">
        <LiquidGlassSegmentedControl
          role="group"
          ariaLabel="Select CAIE subject"
          ariaMode="pressed"
          wrapRows
          items={SUBJECT_ITEMS}
          value={activeSubject}
          onChange={onSelectSubject}
          trackClassName="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-2xl sm:rounded-full max-w-full"
          buttonClassName="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] sm:text-[12.5px]"
        />
      </div>

      {/* Compact Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {subjectMeta.code} {subjectMeta.name}
          </h1>
          <span className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
            {vaultSection === 'paperbank'
              ? `${PAPER_BANK_BY_SUBJECT[activeSubject].length} papers · ${FULL_PAPER_BANK.length.toLocaleString()} indexed`
              : vaultSection === 'local_pdf'
                ? `${recentLocalPdfs.length} recent ${recentLocalPdfs.length === 1 ? 'PDF' : 'PDFs'}`
                : topicalMode === 'annotated'
                  ? `${filteredPapers.length} featured`
                  : `${topicalQuestions.length} ${topicalQuestions.length === 1 ? 'question' : 'questions'}`}
          </span>
        </div>

        <LiquidGlassSegmentedControl
          role="tablist"
          ariaLabel="Vault sections"
          ariaMode="tab"
          items={VAULT_TAB_ITEMS}
          value={vaultSection}
          onChange={setVaultSection}
          trackClassName="inline-flex items-center p-1 rounded-full overflow-x-auto no-scrollbar max-w-full self-start md:self-auto shrink-0"
          buttonClassName="px-3.5 py-1.5 text-[12px] whitespace-nowrap"
        />
      </div>

      {vaultSection === 'paperbank' ? (
        <PaperBankView
          activeSubject={activeSubject}
          isActive={isActive}
          onOpenLocalPdf={handleOpenLocalPdf}
          onOpenDecoderPrefill={onOpenDecoderPrefill}
          onPaperCompleted={onPaperCompleted}
        />
      ) : vaultSection === 'local_pdf' ? (
        <div className="apple-card flex-1 min-h-0 rounded-[20px] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-5 overflow-y-auto">
          <div className="h-14 w-14 rounded-[18px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 border border-[#0071E3]/20 dark:border-[#64D2FF]/25 flex items-center justify-center">
            <FileUp className="h-7 w-7 text-[#0071E3] dark:text-[#64D2FF]" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <h2 className="font-display text-[22px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
              Local Split-Screen PDF Workspace
            </h2>
            <p className="text-[13.5px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
              Drop any Cambridge Question Paper and Mark Scheme PDF from your computer for side-by-side viewing, scratchpad notes, and instant grading — 100% local in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLocalPdfOpen(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] px-6 text-[13.5px] font-semibold text-white shadow-[0_4px_16px_rgba(0,113,227,0.3)] transition-colors cursor-pointer"
          >
            <FileUp className="h-4 w-4" />
            <span>Open Local PDF Workspace</span>
          </button>

          {recentLocalPdfs.length > 0 && (
            <div className="w-full max-w-xl pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-left">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                Recent Local PDFs
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recentLocalPdfs.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLocalPdfOpen(true)}
                    className="rounded-[14px] bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="font-mono text-[12px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                      {item.paperCode ?? item.fileName}
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D] truncate">
                      {item.fileName}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
      {/* Compact Apple Filter Pill Bar */}
      <div className="apple-card rounded-[16px] px-3 py-2.5 shrink-0 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          {/* Search Input + Mobile Bookmark */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="relative flex-1 min-w-[160px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search papers or questions"
                placeholder="Search paper code or keyword..."
                className="w-full h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-3 text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] transition-shadow"
              />
            </div>
            {vaultSection === 'topicals' && (
              <button
                type="button"
                onClick={() => setBookmarkedOnly((prev) => !prev)}
                aria-pressed={bookmarkedOnly}
                aria-label="Show bookmarked papers only"
                title="Bookmarked only"
                className={`md:hidden inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  bookmarkedOnly
                    ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                    : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1A6]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Pill Selectors */}
          <div className="grid grid-cols-3 md:flex md:items-center gap-1.5 shrink-0">
            <div className="relative min-w-0">
              <select
                aria-label="Filter by paper component"
                value={componentFilter}
                onChange={(e) => setComponentFilter(e.target.value)}
                className="appearance-none w-full md:w-auto h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">
                  Component
                </option>
                {subjectMeta.components.map((c) => (
                  <option key={c} value={c} className="bg-white dark:bg-[#1C1C1E]">
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            {vaultSection === 'topicals' && (
              <>
                <div className="relative min-w-0">
                  <select
                    aria-label="Filter by exam session"
                    value={sessionFilter}
                    onChange={(e) => setSessionFilter(e.target.value as 'ALL' | ExamSession)}
                    className="appearance-none w-full md:w-auto h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
                  >
                    {SESSIONS.map((s) => (
                      <option key={s} value={s} className="bg-white dark:bg-[#1C1C1E]">
                        {s === 'ALL' ? 'Session' : s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
                </div>

                <div className="relative min-w-0">
                  <select
                    aria-label="Filter by year"
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="appearance-none w-full md:w-auto h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y} className="bg-white dark:bg-[#1C1C1E]">
                        {y === 'ALL' ? 'Year' : y}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
                </div>

                <div className="relative hidden md:block">
                  <select
                    aria-label="Filter by variant"
                    value={variantFilter}
                    onChange={(e) => setVariantFilter(e.target.value)}
                    className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
                  >
                    <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">
                      Variant
                    </option>
                    <option value="1" className="bg-white dark:bg-[#1C1C1E]">
                      Var 1
                    </option>
                    <option value="2" className="bg-white dark:bg-[#1C1C1E]">
                      Var 2
                    </option>
                    <option value="3" className="bg-white dark:bg-[#1C1C1E]">
                      Var 3
                    </option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
                </div>

                <button
                  type="button"
                  onClick={() => setBookmarkedOnly((prev) => !prev)}
                  aria-pressed={bookmarkedOnly}
                  aria-label="Show bookmarked papers only"
                  title="Bookmarked only"
                  className={`hidden md:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    bookmarkedOnly
                      ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                </button>
              </>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className="col-span-3 md:col-span-1 inline-flex h-8 items-center justify-center gap-1 rounded-full px-2.5 text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3]/10 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Single-line scrollable syllabus chapter pills + Annotated toggle for Topicals */}
        {vaultSection === 'topicals' && (
          <div
            className="flex items-center gap-2 pt-1 border-t border-black/[0.05] dark:border-white/[0.07]"
            role="group"
            aria-label="Filter by syllabus topic"
          >
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1 min-w-0">
              {topicalMode === 'questions' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setTopicFilter('ALL')}
                    className={`px-3 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      topicFilter === 'ALL'
                        ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                        : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                    }`}
                  >
                    All chapters
                  </button>
                  {subjectMeta.topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setTopicFilter(topic.id)}
                      className={`px-3 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        topicFilter === topic.id
                          ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                          : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                      }`}
                    >
                      <span className="font-mono opacity-75 mr-1">{topic.code}</span>
                      {topic.title.split('(')[0].split('&')[0].trim()}
                    </button>
                  ))}
                </>
              ) : (
                <span className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] whitespace-nowrap px-1">
                  Showing {filteredPapers.length} annotated papers with interactive mark scheme &amp; examiner report reader
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-pressed={topicalMode === 'annotated'}
                onClick={() =>
                  setTopicalMode((prev) => (prev === 'annotated' ? 'questions' : 'annotated'))
                }
                className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  topicalMode === 'annotated'
                    ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                    : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <span>{topicalMode === 'annotated' ? '← Topical Questions' : 'Featured Annotated'}</span>
              </button>

              <button
                type="button"
                onClick={() => setLocalPdfOpen(true)}
                className="hidden sm:inline-flex h-7 items-center gap-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] px-2.5 text-[11.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileUp className="h-3 w-3 text-[#0071E3] dark:text-[#64D2FF]" />
                <span>Open PDF</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Bento Table / List Card (Internally Scrollable) */}
      <div className="apple-card flex-1 min-h-0 rounded-[20px] overflow-hidden flex flex-col">
        {vaultSection === 'topicals' && topicalMode === 'annotated' ? (
          filteredPapers.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-3">
              <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                No papers match those filters
              </div>
              <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] max-w-sm">
                Clear the component, session, or bookmark filter to view all indexed {subjectMeta.code} papers.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="flex-1 min-h-0 overflow-y-auto">
              {/* Mobile card rows (zero horizontal scroll) */}
              <div className="md:hidden divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {filteredPapers.map((paper) => {
                  const pct = computeThresholdPct(paper.thresholdA, paper.maxMarks);
                  const tier = computeDifficultyTier(paper.thresholdA, paper.maxMarks);
                  const saved = bookmarkedPaperIds.includes(paper.id);
                  const tierClass =
                    tier === 'Brutal Paper'
                      ? 'text-[#C62828] dark:text-[#FF6961]'
                      : tier === 'High Difficulty'
                        ? 'text-[#B25E00] dark:text-[#FFD60A]'
                        : 'text-[#1D7A36] dark:text-[#4DE074]';
                  const thresholdPillClass =
                    tier === 'Brutal Paper'
                      ? 'bg-rose-500/12 border-rose-500/28 text-rose-700 dark:bg-rose-500/18 dark:border-rose-400/30 dark:text-rose-300'
                      : tier === 'High Difficulty'
                        ? 'bg-amber-500/12 border-amber-500/28 text-amber-800 dark:bg-amber-500/18 dark:border-amber-400/30 dark:text-amber-300'
                        : 'bg-emerald-500/12 border-emerald-500/28 text-emerald-800 dark:bg-emerald-500/18 dark:border-emerald-400/30 dark:text-emerald-300';

                  return (
                    <div
                      key={paper.id}
                      onClick={() => setReaderState({ paper, tab: 'ms' })}
                      className="p-4 space-y-2.5 even:bg-white/[0.28] dark:even:bg-white/[0.015] hover:bg-white/60 dark:hover:bg-white/[0.05] active:bg-white/75 dark:active:bg-white/[0.07] transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-mono text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                            {paper.paperCode}
                          </div>
                          <div className="text-[12px] text-[#6E6E73] dark:text-[#98989D] mt-0.5 tabular-nums">
                            {paper.component} · {paper.session} {paper.year}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(paper.id);
                          }}
                          aria-label={saved ? `Remove bookmark for ${paper.paperCode}` : `Bookmark ${paper.paperCode}`}
                          className="p-1.5 rounded-full text-[#8E8E93] hover:text-[#0071E3]"
                        >
                          {saved ? (
                            <BookmarkCheck className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                          ) : (
                            <Bookmark className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11.5px] tabular-nums">
                          <span
                            className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono font-semibold ${thresholdPillClass}`}
                          >
                            A: {paper.thresholdA}/{paper.maxMarks} ({pct}%)
                          </span>
                          <span className={`font-medium ${tierClass}`}>{tier}</span>
                        </div>
                        <div className="inline-flex items-center gap-1 shrink-0">
                          {(['scratchpad', 'ms', 'er'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReaderState({ paper, tab: t });
                              }}
                              className="rounded-full bg-white/60 dark:bg-white/[0.1] border border-white/75 dark:border-white/[0.1] px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                            >
                              {t === 'scratchpad' ? 'QP' : t.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop high-density Apple Liquid Glass table */}
              <table className="hidden md:table w-full text-left border-collapse">
                <thead className="sticky top-0 z-10 bg-white/84 dark:bg-[#1C1C1E]/88 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none">
                  <tr className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                    <th className="py-3 pl-5 pr-3">Paper</th>
                    <th className="py-3 px-3">Component</th>
                    <th className="py-3 px-3">Session &amp; Variant</th>
                    <th className="py-3 px-3">Grade A Threshold</th>
                    <th className="py-3 px-3">Difficulty</th>
                    <th className="py-3 pl-3 pr-5 text-right">Reader</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.045] dark:divide-white/[0.06]">
                  {filteredPapers.map((paper) => {
                    const pct = computeThresholdPct(paper.thresholdA, paper.maxMarks);
                    const tier = computeDifficultyTier(paper.thresholdA, paper.maxMarks);
                    const saved = bookmarkedPaperIds.includes(paper.id);
                    const tierClass =
                      tier === 'Brutal Paper'
                        ? 'text-rose-700 dark:text-rose-400'
                        : tier === 'High Difficulty'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400';
                    const thresholdPillClass =
                      tier === 'Brutal Paper'
                        ? 'bg-rose-500/10 border-rose-500/25 text-rose-700 dark:bg-rose-500/16 dark:border-rose-400/30 dark:text-rose-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
                        : tier === 'High Difficulty'
                          ? 'bg-amber-500/11 border-amber-500/25 text-amber-800 dark:bg-amber-500/16 dark:border-amber-400/30 dark:text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
                          : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-800 dark:bg-emerald-500/16 dark:border-emerald-400/30 dark:text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]';

                    return (
                      <tr
                        key={paper.id}
                        onClick={() => setReaderState({ paper, tab: 'ms' })}
                        className="group cursor-pointer even:bg-white/[0.3] dark:even:bg-white/[0.015] hover:bg-white/75 dark:hover:bg-white/[0.06] transition-colors"
                      >
                        <td className="py-3 pl-5 pr-3 align-middle whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleBookmark(paper.id);
                              }}
                              aria-label={
                                saved
                                  ? `Remove bookmark for ${paper.paperCode}`
                                  : `Bookmark ${paper.paperCode}`
                              }
                              className="p-1 rounded-full text-[#AEAEB2] hover:text-[#0071E3] dark:hover:text-[#64D2FF] transition-colors cursor-pointer"
                            >
                              {saved ? (
                                <BookmarkCheck className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                              ) : (
                                <Bookmark className="h-4 w-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReaderState({ paper, tab: 'ms' });
                              }}
                              className="font-mono text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] transition-colors focus:outline-none focus-visible:underline cursor-pointer"
                            >
                              {paper.paperCode}
                            </button>
                          </div>
                        </td>

                        <td className="py-3 px-3 align-middle text-[13px] text-[#3A3A3C] dark:text-[#E5E5EA] whitespace-nowrap">
                          {paper.component}
                        </td>

                        <td className="py-3 px-3 align-middle text-[12.5px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
                          {paper.session} {paper.year} · Var {paper.variant}
                        </td>

                        <td className="py-3 px-3 align-middle whitespace-nowrap">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[12px] font-semibold tabular-nums backdrop-blur-sm ${thresholdPillClass}`}
                          >
                            {paper.thresholdA}/{paper.maxMarks}
                            <span className="ml-1.5 opacity-80 font-medium">
                              ({pct}%)
                            </span>
                          </span>
                        </td>

                        <td className={`py-3 px-3 align-middle text-[12.5px] font-medium whitespace-nowrap ${tierClass}`}>
                          {tier}
                        </td>

                        <td className="py-3 pl-3 pr-5 align-middle text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReaderState({ paper, tab: 'scratchpad' });
                              }}
                              className="rounded-full bg-black/[0.04] dark:bg-white/[0.08] px-2.5 py-1 text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.15] transition-colors"
                            >
                              QP
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReaderState({ paper, tab: 'ms' });
                              }}
                              className="rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 px-2.5 py-1 text-[11.5px] font-semibold text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:text-white transition-colors"
                            >
                              MS
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReaderState({ paper, tab: 'er' });
                              }}
                              className="rounded-full bg-black/[0.04] dark:bg-white/[0.08] px-2.5 py-1 text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.15] transition-colors"
                            >
                              ER
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        ) : topicalQuestions.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-3">
            <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No pre-indexed topical questions for this chapter yet
            </div>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] max-w-md">
              Browse all indexed {subjectMeta.code} questions or open this chapter in AI Decoder to grade a question from your own paper or PDF.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {topicFilter !== 'ALL' && (() => {
                const activeTopic = subjectMeta.topics.find((t) => t.id === topicFilter);
                return activeTopic ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDecoderPrefill({
                        subject: activeTopic.subject,
                        paperCode: `CAIE ${activeTopic.subject} · Topic ${activeTopic.code}`,
                        topicId: activeTopic.id,
                        marksAvailable: activeTopic.subject === '9708' ? 8 : 4,
                        questionText: '',
                        markSchemeText: '',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors cursor-pointer"
                  >
                    <ScanText className="h-3.5 w-3.5" />
                    <span>Open in AI Decoder</span>
                  </button>
                ) : null;
              })()}
              <button
                type="button"
                onClick={() => {
                  setTopicFilter('ALL');
                  setSearchQuery('');
                }}
                className="rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 py-1.5 text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
              >
                Show all chapters
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.07]">
            {topicalQuestions.map(({ paper, question }) => {
              const topic = subjectMeta.topics.find((t) => t.id === question.topicId);
              return (
                <div
                  key={question.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 even:bg-white/[0.26] dark:even:bg-white/[0.015] hover:bg-white/65 dark:hover:bg-white/[0.05] transition-colors"
                >
                  <div className="space-y-1.5 max-w-2xl min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                      <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {paper.paperCode}
                      </span>
                      <span>·</span>
                      <span>{question.number}</span>
                      <span>·</span>
                      <span>{question.marks} marks</span>
                      {topic && (
                        <>
                          <span>·</span>
                          <button
                            type="button"
                            onClick={() => setSelectedSyllabusTopic(topic)}
                            className="text-[#0071E3] dark:text-[#0A84FF] font-medium hover:underline cursor-pointer"
                          >
                            {topic.code} {topic.title}
                          </button>
                        </>
                      )}
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                      {question.prompt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setReaderState({ paper, tab: 'ms' })}
                      className="rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap"
                    >
                      Open Reader
                    </button>
                    <button
                      type="button"
                      onClick={() => onSendToDecoder(question, paper)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap"
                    >
                      <ScanText className="h-3.5 w-3.5" />
                      <span>Grade</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
        </>
      )}

      {readerState && (
        <SplitReaderModal
          paper={readerState.paper}
          initialTab={readerState.tab}
          isActive={isActive}
          isBookmarked={bookmarkedPaperIds.includes(readerState.paper.id)}
          onToggleBookmark={onToggleBookmark}
          onClose={() => setReaderState(null)}
          onSendToDecoder={(q, p) => {
            setReaderState(null);
            onSendToDecoder(q, p);
          }}
        />
      )}

      {localPdfOpen && (
        <LocalPdfWorkspace
          activeSubject={activeSubject}
          isActive={isActive}
          recentLocalPdfs={recentLocalPdfs}
          scratchpads={localPdfScratchpads}
          initialFiles={initialLocalPdfFiles}
          onClearInitialFiles={onClearInitialLocalPdfFiles}
          onClose={() => {
            onClearInitialLocalPdfFiles?.();
            setLocalPdfOpen(false);
          }}
          onLogRecentPdf={onLogRecentPdf}
          onClearRecentPdfs={onClearRecentPdfs}
          onSaveScratchpad={onSaveLocalPdfScratchpad}
          onLogWeakTopicMistake={onRecordWeakTopic}
          onOpenInFullDecoder={(prefill) => {
            setLocalPdfOpen(false);
            onOpenDecoderPrefill(prefill);
          }}
        />
      )}

      <SyllabusTopicDrawer
        topic={selectedSyllabusTopic}
        isActive={isActive}
        onClose={() => setSelectedSyllabusTopic(null)}
        onSendToDecoder={onOpenDecoderPrefill}
        onLaunchCambrillionPack={onLaunchCambrillionPack}
        onFilterTopicals={(tid) => {
          setTopicalMode('questions');
          setTopicFilter(tid);
          setVaultSection('topicals');
        }}
      />
    </div>
  );
});
