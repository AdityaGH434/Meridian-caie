import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  PAPER_BANK_BY_SUBJECT,
  PAPER_BANK_YEARS,
  SUBJECT_COMPONENT_SPECS,
  filterPaperBank,
  loadCompletedPaperIds,
  saveCompletedPaperIds,
  type PaperBankEntry,
  type PaperDifficulty,
  type PaperResourceType,
} from '../../lib/paper-bank';
import type { ExamSession, SubjectCode } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { ResourceLauncherModal } from './ResourceLauncherModal';
import { ErTrapsModal } from './ErTrapsModal';

interface PaperBankViewProps {
  activeSubject: SubjectCode;
  onOpenLocalPdf: () => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
}

const SESSIONS: Array<'ALL' | ExamSession> = [
  'ALL',
  'Feb/March',
  'May/June',
  'Oct/Nov',
];

const PAGE_SIZE = 60;

export function PaperBankView({
  activeSubject,
  onOpenLocalPdf,
  onOpenDecoderPrefill,
}: PaperBankViewProps) {
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [sessionFilter, setSessionFilter] = useState<'ALL' | ExamSession>('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [variantFilter, setVariantFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | PaperDifficulty>('ALL');
  const [completedOnly, setCompletedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedPaperIds());
  const [openGtPopoverId, setOpenGtPopoverId] = useState<string | null>(null);
  const [launcherState, setLauncherState] = useState<{
    entry: PaperBankEntry;
    resource: PaperResourceType;
  } | null>(null);
  const [erTrapEntry, setErTrapEntry] = useState<PaperBankEntry | null>(null);

  const tableContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setComponentFilter('ALL');
    setPage(1);
    setOpenGtPopoverId(null);
  }, [activeSubject]);

  useEffect(() => {
    if (!openGtPopoverId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenGtPopoverId(null);
    };
    const onClick = () => setOpenGtPopoverId(null);
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [openGtPopoverId]);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const subjectPapers = PAPER_BANK_BY_SUBJECT[activeSubject];
  const componentSpecs = SUBJECT_COMPONENT_SPECS[activeSubject];

  const solvedCountForSubject = useMemo(
    () => subjectPapers.reduce((acc, p) => (completedSet.has(p.id) ? acc + 1 : acc), 0),
    [subjectPapers, completedSet]
  );

  const filtered = useMemo(
    () =>
      filterPaperBank(
        subjectPapers,
        {
          subject: activeSubject,
          component: componentFilter,
          session: sessionFilter,
          year: yearFilter,
          variant: variantFilter,
          difficulty: difficultyFilter,
          completedOnly,
          searchQuery,
        },
        completedSet
      ),
    [
      subjectPapers,
      activeSubject,
      componentFilter,
      sessionFilter,
      yearFilter,
      variantFilter,
      difficultyFilter,
      completedOnly,
      searchQuery,
      completedSet,
    ]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const visibleRows = useMemo(
    () => filtered.slice(pageStart, pageStart + PAGE_SIZE),
    [filtered, pageStart]
  );

  const updateFilter = (fn: () => void) => {
    fn();
    setPage(1);
    setOpenGtPopoverId(null);
  };

  const resetFilters = () => {
    setComponentFilter('ALL');
    setSessionFilter('ALL');
    setYearFilter('ALL');
    setVariantFilter('ALL');
    setDifficultyFilter('ALL');
    setCompletedOnly(false);
    setSearchQuery('');
    setPage(1);
  };

  const hasActiveFilters =
    componentFilter !== 'ALL' ||
    sessionFilter !== 'ALL' ||
    yearFilter !== 'ALL' ||
    variantFilter !== 'ALL' ||
    difficultyFilter !== 'ALL' ||
    completedOnly ||
    searchQuery.trim().length > 0;

  const toggleCompleted = (paperId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(paperId)
        ? prev.filter((id) => id !== paperId)
        : [...prev, paperId];
      saveCompletedPaperIds(next);
      return next;
    });
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    setOpenGtPopoverId(null);
    tableContainerRef.current?.scrollTo({ top: 0 });
  };

  const getThresholdBadgeClass = (difficulty: PaperDifficulty) =>
    difficulty === 'brutal'
      ? 'bg-rose-500/10 border-rose-500/25 text-rose-700 dark:bg-rose-500/16 dark:border-rose-400/30 dark:text-rose-300'
      : difficulty === 'high'
        ? 'bg-amber-500/12 border-amber-500/28 text-amber-800 dark:bg-amber-500/16 dark:border-amber-400/30 dark:text-amber-300'
        : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-800 dark:bg-emerald-500/16 dark:border-emerald-400/30 dark:text-emerald-300';

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      {/* Instant Multi-Filter Bar */}
      <div className="apple-card rounded-[16px] px-3 py-2.5 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[180px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateFilter(() => setSearchQuery(e.target.value))}
              aria-label="Search paper bank by code or filename"
              placeholder="Search code or file (e.g. 9701_s24_qp_22)..."
              className="w-full h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-3 text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
            />
          </div>

          {/* Pill Selectors */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <div className="relative">
              <select
                aria-label="Filter by component"
                value={componentFilter}
                onChange={(e) => updateFilter(() => setComponentFilter(e.target.value))}
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">Component</option>
                {componentSpecs.map((spec) => (
                  <option key={spec.number} value={String(spec.number)} className="bg-white dark:bg-[#1C1C1E]">
                    {spec.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by session"
                value={sessionFilter}
                onChange={(e) => updateFilter(() => setSessionFilter(e.target.value as 'ALL' | ExamSession))}
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                {SESSIONS.map((s) => (
                  <option key={s} value={s} className="bg-white dark:bg-[#1C1C1E]">
                    {s === 'ALL' ? 'Session' : s}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by year"
                value={yearFilter}
                onChange={(e) => updateFilter(() => setYearFilter(e.target.value))}
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">Year</option>
                {PAPER_BANK_YEARS.map((y) => (
                  <option key={y} value={String(y)} className="bg-white dark:bg-[#1C1C1E]">
                    {y}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by variant"
                value={variantFilter}
                onChange={(e) => updateFilter(() => setVariantFilter(e.target.value))}
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">Variant</option>
                <option value="1" className="bg-white dark:bg-[#1C1C1E]">Var 1</option>
                <option value="2" className="bg-white dark:bg-[#1C1C1E]">Var 2</option>
                <option value="3" className="bg-white dark:bg-[#1C1C1E]">Var 3</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by difficulty"
                value={difficultyFilter}
                onChange={(e) =>
                  updateFilter(() => setDifficultyFilter(e.target.value as 'ALL' | PaperDifficulty))
                }
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-[#1C1C1E]">Difficulty</option>
                <option value="brutal" className="bg-white dark:bg-[#1C1C1E]">Brutal &lt;58%</option>
                <option value="standard" className="bg-white dark:bg-[#1C1C1E]">Standard</option>
                <option value="high" className="bg-white dark:bg-[#1C1C1E]">High Threshold</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8E8E93]" />
            </div>

            <button
              type="button"
              onClick={() => updateFilter(() => setCompletedOnly((v) => !v))}
              aria-pressed={completedOnly}
              className={`inline-flex h-8 items-center gap-1 rounded-full px-3 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                completedOnly
                  ? 'bg-emerald-600 text-white'
                  : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              <span>{solvedCountForSubject}/{subjectPapers.length}</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset paper bank filters"
                className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Scrollable Table Card */}
      <div className="apple-card flex-1 min-h-0 rounded-[20px] overflow-hidden flex flex-col">
        {filtered.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-3">
            <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No papers match those filters
            </div>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] max-w-sm">
              Note: Feb/March sessions only use Variant 2. Try clearing a filter to see all {subjectPapers.length} {activeSubject} papers (2016–2026).
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#0077ED] dark:bg-[#0A84FF] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <div ref={tableContainerRef} className="flex-1 min-h-0 overflow-y-auto">
              {/* Mobile Cards (<md) */}
              <div className="md:hidden divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {visibleRows.map((entry) => {
                  const solved = completedSet.has(entry.id);
                  return (
                    <div
                      key={entry.id}
                      className="p-4 space-y-2.5 even:bg-white/[0.28] dark:even:bg-white/[0.015]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <label className="flex items-start gap-2.5 min-w-0 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={solved}
                            onChange={() => toggleCompleted(entry.id)}
                            aria-label={`Mark ${entry.paperCode} completed`}
                            className="mt-1 h-4 w-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                          />
                          <div className="min-w-0">
                            <div
                              className={`font-mono text-[13.5px] font-semibold ${
                                solved
                                  ? 'text-emerald-700 dark:text-emerald-400 line-through decoration-emerald-500/40'
                                  : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                              }`}
                            >
                              {entry.paperCode}
                            </div>
                            <div className="font-mono text-[11px] text-[#6E6E73] dark:text-[#98989D] truncate">
                              {entry.files.qp}
                            </div>
                          </div>
                        </label>
                        <button
                          type="button"
                          onClick={() => setErTrapEntry(entry)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/12 border border-amber-500/25 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800 dark:text-amber-300"
                        >
                          <AlertTriangle className="h-3 w-3" />
                          <span>ER Traps</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenGtPopoverId((prev) => (prev === entry.id ? null : entry.id));
                          }}
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${getThresholdBadgeClass(
                            entry.difficulty
                          )}`}
                        >
                          A: {entry.thresholds.A}/{entry.maxMarks} ({entry.thresholdAPct}%)
                        </button>

                        <div className="inline-flex items-center gap-1">
                          {(['qp', 'ms', 'er', 'gt'] as const).map((res) => (
                            <button
                              key={res}
                              type="button"
                              onClick={() => setLauncherState({ entry, resource: res })}
                              className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                                res === 'ms'
                                  ? 'bg-[#0071E3]/12 text-[#0071E3] dark:bg-[#0A84FF]/22 dark:text-[#64D2FF]'
                                  : 'bg-black/[0.05] dark:bg-white/[0.1] text-[#1D1D1F] dark:text-[#F5F5F7]'
                              }`}
                            >
                              {res.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>

                      {openGtPopoverId === entry.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-[12px] bg-white/90 dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.14] px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums"
                        >
                          {(['A', 'B', 'C', 'D', 'E'] as const).map((g) => (
                            <div key={g} className="text-center">
                              <div className="text-[#6E6E73] dark:text-[#98989D] font-semibold">{g}</div>
                              <div className="text-[#1D1D1F] dark:text-white font-bold">
                                {entry.thresholds[g]}
                              </div>
                            </div>
                          ))}
                          <span className="text-[10px] text-[#6E6E73] dark:text-[#98989D]">
                            /{entry.maxMarks}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table (md+) */}
              <table className="hidden md:table w-full text-left border-collapse">
                <thead className="sticky top-0 z-20 bg-white/82 dark:bg-[#1C1C1E]/88 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.09]">
                  <tr className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                    <th className="py-2.5 pl-4 pr-2 w-10">Done</th>
                    <th className="py-2.5 px-3">Paper Code &amp; Filename</th>
                    <th className="py-2.5 px-3">Grade A Threshold</th>
                    <th className="py-2.5 px-3 text-center">Official Files</th>
                    <th className="py-2.5 pl-3 pr-4 text-right">Insights</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.045] dark:divide-white/[0.06]">
                  {visibleRows.map((entry) => {
                    const solved = completedSet.has(entry.id);
                    const popoverOpen = openGtPopoverId === entry.id;
                    return (
                      <tr
                        key={entry.id}
                        className="even:bg-white/[0.28] dark:even:bg-white/[0.015] hover:bg-white/75 dark:hover:bg-white/[0.05] transition-colors"
                      >
                        <td className="py-2.5 pl-4 pr-2 align-middle">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={solved}
                            aria-label={`Mark ${entry.paperCode} completed`}
                            onClick={() => toggleCompleted(entry.id)}
                            className={`inline-flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors cursor-pointer ${
                              solved
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white/70 dark:bg-white/[0.08] border-black/20 dark:border-white/25 hover:border-emerald-500'
                            }`}
                          >
                            {solved && <Check className="h-3.5 w-3.5 stroke-[2.6]" />}
                          </button>
                        </td>

                        <td className="py-2.5 px-3 align-middle">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span
                              className={`font-mono text-[13px] font-semibold whitespace-nowrap ${
                                solved
                                  ? 'text-emerald-700 dark:text-emerald-400 line-through decoration-emerald-500/45'
                                  : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                              }`}
                            >
                              {entry.paperCode}
                            </span>
                            <span className="text-[#8E8E93] text-[11px]" aria-hidden="true">•</span>
                            <span className="font-mono text-[11.5px] text-[#6E6E73] dark:text-[#98989D] whitespace-nowrap">
                              {entry.files.qp}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#8E8E93] dark:text-[#8E8E93] mt-0.5">
                            {entry.componentLabel} · {entry.session} {entry.year} · Var {entry.variant}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 align-middle relative whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11.5px] font-semibold tabular-nums ${getThresholdBadgeClass(
                                entry.difficulty
                              )}`}
                            >
                              A: {entry.thresholds.A}/{entry.maxMarks} ({entry.thresholdAPct}%)
                            </span>

                            <button
                              type="button"
                              aria-label={`View A-E grade thresholds for ${entry.paperCode}`}
                              aria-expanded={popoverOpen}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenGtPopoverId((prev) => (prev === entry.id ? null : entry.id));
                              }}
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10.5px] font-bold transition-colors cursor-pointer ${
                                popoverOpen
                                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] dark:bg-white dark:text-[#1D1D1F]'
                                  : 'bg-black/[0.04] dark:bg-white/[0.08] border-black/[0.06] dark:border-white/[0.12] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                              }`}
                            >
                              A–E
                            </button>
                          </div>

                          {popoverOpen && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              role="dialog"
                              aria-label={`Grade cutoffs for ${entry.paperCode}`}
                              className="absolute left-3 top-full mt-1 z-30 w-[236px] rounded-[14px] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-xl border border-black/[0.1] dark:border-white/[0.16] shadow-xl p-3 space-y-2"
                            >
                              <div className="flex items-center justify-between text-[10.5px] font-semibold">
                                <span className="text-[#1D1D1F] dark:text-white">{entry.paperCode} Cutoffs</span>
                                <span
                                  className={
                                    entry.thresholdVerified
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-[#8E8E93]'
                                  }
                                >
                                  {entry.thresholdVerified ? 'Verified' : 'Est. curve'}
                                </span>
                              </div>
                              <div className="grid grid-cols-5 gap-1.5 text-center font-mono tabular-nums">
                                {(['A', 'B', 'C', 'D', 'E'] as const).map((g) => (
                                  <div
                                    key={g}
                                    className="rounded-lg bg-black/[0.04] dark:bg-white/[0.08] py-1.5"
                                  >
                                    <div className="text-[10px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                                      {g}
                                    </div>
                                    <div className="text-[12px] font-bold text-[#1D1D1F] dark:text-white">
                                      {entry.thresholds[g]}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="text-[10.5px] text-[#6E6E73] dark:text-[#98989D] text-center">
                                Out of {entry.maxMarks} marks
                              </div>
                            </div>
                          )}
                        </td>

                        <td className="py-2.5 px-3 align-middle text-center whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            {(['qp', 'ms', 'er', 'gt'] as const).map((res) => (
                              <button
                                key={res}
                                type="button"
                                onClick={() => setLauncherState({ entry, resource: res })}
                                title={`Open ${entry.files[res]}`}
                                className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                                  res === 'ms'
                                    ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:text-white'
                                    : res === 'gt'
                                      ? 'bg-[#AF52DE]/10 dark:bg-[#BF5AF2]/18 text-[#7D2CA8] dark:text-[#DA8FFF] hover:bg-[#AF52DE] hover:text-white dark:hover:bg-[#BF5AF2] dark:hover:text-white'
                                      : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.1] dark:hover:bg-white/[0.16]'
                                }`}
                              >
                                {res.toUpperCase()}
                              </button>
                            ))}
                          </div>
                        </td>

                        <td className="py-2.5 pl-3 pr-4 align-middle text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setErTrapEntry(entry)}
                            className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 hover:bg-amber-500/22 border border-amber-500/25 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300 transition-colors cursor-pointer"
                          >
                            <AlertTriangle className="h-3 w-3" />
                            <span>ER Traps</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Clean Pagination Bar */}
            <div className="shrink-0 px-4 py-2 border-t border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-[#1C1C1E]/65 flex items-center justify-between gap-2 text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
              <span>
                Showing <strong className="text-[#1D1D1F] dark:text-white">{pageStart + 1}–{Math.min(pageStart + PAGE_SIZE, filtered.length)}</strong> of{' '}
                <strong className="text-[#1D1D1F] dark:text-white">{filtered.length.toLocaleString()}</strong> papers
              </span>

              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => changePage(safePage - 1)}
                  aria-label="Previous page"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.09] text-[#1D1D1F] dark:text-white disabled:opacity-35 hover:bg-black/[0.1] dark:hover:bg-white/[0.16] transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 font-mono text-[11.5px] font-semibold text-[#1D1D1F] dark:text-white">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => changePage(safePage + 1)}
                  aria-label="Next page"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.09] text-[#1D1D1F] dark:text-white disabled:opacity-35 hover:bg-black/[0.1] dark:hover:bg-white/[0.16] transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {launcherState && (
        <ResourceLauncherModal
          entry={launcherState.entry}
          resource={launcherState.resource}
          onClose={() => setLauncherState(null)}
          onLoadLocalPdf={onOpenLocalPdf}
        />
      )}

      {erTrapEntry && (
        <ErTrapsModal
          entry={erTrapEntry}
          onClose={() => setErTrapEntry(null)}
          onPracticeInDecoder={onOpenDecoderPrefill}
        />
      )}
    </div>
  );
}
