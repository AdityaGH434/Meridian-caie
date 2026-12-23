import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  ScanText,
  ChevronDown,
  FileUp,
} from 'lucide-react';
import { PAST_PAPERS } from '../../data/papers';
import { SUBJECTS } from '../../data/subjects';
import type {
  ExamSession,
  PaperQuestion,
  PastPaper,
  RecentLocalPdf,
  SubjectCode,
  VaultFilters,
} from '../../types/caie';
import {
  computeDifficultyTier,
  computeThresholdPct,
  filterPapers,
} from '../../utils/caieLogic';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { SplitReaderModal } from './SplitReaderModal';
import { LocalPdfWorkspace } from './LocalPdfWorkspace';

interface ResourceVaultProps {
  activeSubject: SubjectCode;
  bookmarkedPaperIds: string[];
  recentLocalPdfs: RecentLocalPdf[];
  localPdfScratchpads: Record<string, string>;
  initialTopicId?: string;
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
}

const SESSIONS: Array<'ALL' | ExamSession> = [
  'ALL',
  'Feb/March',
  'May/June',
  'Oct/Nov',
];

const YEARS = ['ALL', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

export function ResourceVault({
  activeSubject,
  bookmarkedPaperIds,
  recentLocalPdfs,
  localPdfScratchpads,
  initialTopicId,
  initialLocalPdfFiles,
  onClearInitialLocalPdfFiles,
  onToggleBookmark,
  onSendToDecoder,
  onOpenDecoderPrefill,
  onLogRecentPdf,
  onClearRecentPdfs,
  onSaveLocalPdfScratchpad,
  onRecordWeakTopic,
}: ResourceVaultProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [viewMode, setViewMode] = useState<'yearly' | 'topical'>(
    initialTopicId ? 'topical' : 'yearly'
  );
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [sessionFilter, setSessionFilter] = useState<'ALL' | ExamSession>('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [variantFilter, setVariantFilter] = useState('ALL');
  const [topicFilter, setTopicFilter] = useState(initialTopicId || 'ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [localPdfOpen, setLocalPdfOpen] = useState(
    Boolean(initialLocalPdfFiles && initialLocalPdfFiles.length > 0)
  );

  const [readerState, setReaderState] = useState<{
    paper: PastPaper;
    tab: 'ms' | 'er' | 'scratchpad';
  } | null>(null);

  const filters: VaultFilters = useMemo(
    () => ({
      subject: activeSubject,
      component: componentFilter,
      session: sessionFilter,
      year: yearFilter,
      variant: variantFilter,
      topicId: viewMode === 'topical' ? topicFilter : 'ALL',
      bookmarkedOnly,
      searchQuery,
    }),
    [
      activeSubject,
      componentFilter,
      sessionFilter,
      yearFilter,
      variantFilter,
      viewMode,
      topicFilter,
      bookmarkedOnly,
      searchQuery,
    ]
  );

  const filteredPapers = useMemo(
    () => filterPapers(PAST_PAPERS, filters, bookmarkedPaperIds),
    [filters, bookmarkedPaperIds]
  );

  const topicalQuestions = useMemo(() => {
    const items: Array<{ paper: PastPaper; question: PaperQuestion }> = [];
    for (const paper of PAST_PAPERS) {
      if (paper.subject !== activeSubject) continue;
      for (const q of paper.questions) {
        if (topicFilter !== 'ALL' && q.topicId !== topicFilter) continue;
        if (
          searchQuery.trim() &&
          !q.prompt.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
          !paper.paperCode.toLowerCase().includes(searchQuery.trim().toLowerCase())
        ) {
          continue;
        }
        items.push({ paper, question: q });
      }
    }
    return items;
  }, [activeSubject, topicFilter, searchQuery]);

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
      {/* Compact Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {subjectMeta.code} {subjectMeta.name}
          </h1>
          <span className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
            {viewMode === 'yearly'
              ? `${filteredPapers.length} ${filteredPapers.length === 1 ? 'paper' : 'papers'}`
              : `${topicalQuestions.length} ${topicalQuestions.length === 1 ? 'question' : 'questions'}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setLocalPdfOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-3.5 text-[12px] font-semibold text-white shadow-[0_1px_4px_rgba(0,113,227,0.28)] hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap"
          >
            <FileUp className="h-3.5 w-3.5" />
            <span>Open Local PDF</span>
            {recentLocalPdfs.length > 0 && (
              <span className="ml-0.5 rounded-full bg-white/20 px-1.5 py-0.2 text-[10.5px] font-bold tabular-nums">
                {recentLocalPdfs.length}
              </span>
            )}
          </button>

          <div
            className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] border border-black/[0.04] dark:border-white/[0.06] shrink-0"
            role="tablist"
            aria-label="Resource view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'yearly'}
              onClick={() => setViewMode('yearly')}
              className={`relative px-3.5 py-1 text-[12px] font-medium rounded-full transition-colors whitespace-nowrap ${
                viewMode === 'yearly'
                  ? 'text-[#1D1D1F] dark:text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              {viewMode === 'yearly' && (
                <motion.span
                  layoutId="vault-view-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">Yearly Papers</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'topical'}
              onClick={() => setViewMode('topical')}
              className={`relative px-3.5 py-1 text-[12px] font-medium rounded-full transition-colors whitespace-nowrap ${
                viewMode === 'topical'
                  ? 'text-[#1D1D1F] dark:text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              {viewMode === 'topical' && (
                <motion.span
                  layoutId="vault-view-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">Topicals</span>
            </button>
          </div>
        </div>
      </div>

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

        {/* Single-line scrollable syllabus chapter pills for Topicals */}
        {viewMode === 'topical' && (
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-black/[0.05] dark:border-white/[0.07]"
            role="group"
            aria-label="Filter by syllabus topic"
          >
            <button
              type="button"
              onClick={() => setTopicFilter('ALL')}
              className={`px-3 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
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
                className={`px-3 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  topicFilter === topic.id
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                <span className="font-mono opacity-75 mr-1">{topic.code}</span>
                {topic.title.split('&')[0].trim()}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Bento Table / List Card (Internally Scrollable) */}
      <div className="apple-card flex-1 min-h-0 rounded-[20px] overflow-hidden flex flex-col">
        {viewMode === 'yearly' ? (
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
                      ? 'text-[#FF3B30] dark:text-[#FF453A]'
                      : tier === 'High Difficulty'
                        ? 'text-[#C93400] dark:text-[#FF9F0A]'
                        : 'text-[#248A3D] dark:text-[#30D158]';

                  return (
                    <div
                      key={paper.id}
                      onClick={() => setReaderState({ paper, tab: 'ms' })}
                      className="p-4 space-y-2.5 active:bg-black/[0.03] dark:active:bg-white/[0.05] cursor-pointer"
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
                        <div className="text-[12px] tabular-nums">
                          <span className="font-mono font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                            A: {paper.thresholdA}/{paper.maxMarks} ({pct}%)
                          </span>
                          <span className="mx-1.5 text-black/20 dark:text-white/20">·</span>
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
                              className="rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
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

              {/* Desktop high-density Apple table */}
              <table className="hidden md:table w-full text-left border-collapse">
                <thead className="sticky top-0 z-10 bg-[#FAFAFC]/95 dark:bg-[#1C1C1E]/95 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]">
                  <tr className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                    <th className="py-3 pl-5 pr-3 font-medium">Paper</th>
                    <th className="py-3 px-3 font-medium">Component</th>
                    <th className="py-3 px-3 font-medium">Session &amp; Variant</th>
                    <th className="py-3 px-3 font-medium">Grade A Threshold</th>
                    <th className="py-3 px-3 font-medium">Difficulty</th>
                    <th className="py-3 pl-3 pr-5 font-medium text-right">Reader</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                  {filteredPapers.map((paper) => {
                    const pct = computeThresholdPct(paper.thresholdA, paper.maxMarks);
                    const tier = computeDifficultyTier(paper.thresholdA, paper.maxMarks);
                    const saved = bookmarkedPaperIds.includes(paper.id);
                    const tierClass =
                      tier === 'Brutal Paper'
                        ? 'text-[#FF3B30] dark:text-[#FF453A]'
                        : tier === 'High Difficulty'
                          ? 'text-[#C93400] dark:text-[#FF9F0A]'
                          : 'text-[#248A3D] dark:text-[#30D158]';

                    return (
                      <tr
                        key={paper.id}
                        onClick={() => setReaderState({ paper, tab: 'ms' })}
                        className="group cursor-pointer hover:bg-black/[0.025] dark:hover:bg-white/[0.045] transition-colors"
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
                              className="p-1 rounded-full text-[#AEAEB2] hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors"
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
                              className="font-mono text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors focus:outline-none focus-visible:underline"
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

                        <td className="py-3 px-3 align-middle font-mono text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums whitespace-nowrap">
                          {paper.thresholdA}/{paper.maxMarks}{' '}
                          <span className="text-[#6E6E73] dark:text-[#98989D] font-normal">
                            ({pct}%)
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
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
            <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No topical questions found for this chapter
            </div>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D]">
              Select &ldquo;All chapters&rdquo; to browse all indexed syllabus questions in {subjectMeta.code}.
            </p>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.07]">
            {topicalQuestions.map(({ paper, question }) => {
              const topic = subjectMeta.topics.find((t) => t.id === question.topicId);
              return (
                <div
                  key={question.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.035] transition-colors"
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
                          <span className="text-[#0071E3] dark:text-[#0A84FF] font-medium">
                            {topic.code} {topic.title}
                          </span>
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

      {readerState && (
        <SplitReaderModal
          paper={readerState.paper}
          initialTab={readerState.tab}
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
    </div>
  );
}
