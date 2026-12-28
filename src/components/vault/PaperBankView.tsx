import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  Check,
  ChevronDown,
  RotateCcw,
  Search,
  MoreHorizontal,
  Copy,
  FileUp,
  ExternalLink,
} from 'lucide-react';
import {
  GROUPED_SESSIONS_BY_SUBJECT,
  PAPER_BANK_BY_SUBJECT,
  PAPER_BANK_ENTRY_BY_ID,
  PAPER_BANK_YEARS,
  SUBJECT_COMPONENT_SPECS,
  SUBJECT_HAS_UNVERIFIED,
  filterPaperBank,
  groupPaperBankBySession,
  sortPaperBank,
  loadCompletedPaperIds,
  saveCompletedPaperIds,
  getDirectPdfUrl,
  getBestExamHelpUrl,
  type PaperBankEntry,
  type PaperBankGtFilter,
  type PaperBankSortOption,
} from '../../lib/paper-bank';
import type { ExamSession, SubjectCode } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { ErTrapsModal } from './ErTrapsModal';

interface PaperBankViewProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  onOpenLocalPdf: () => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onPaperCompleted?: (paperId: string) => void;
}

const EMPTY_COMPLETED_SET = new Set<string>();
const RESOURCE_TYPES = ['qp', 'ms', 'er', 'gt'] as const;
const RESOURCE_TITLES: Record<(typeof RESOURCE_TYPES)[number], string> = {
  qp: 'Question Paper',
  ms: 'Mark Scheme',
  er: 'Examiner Report',
  gt: 'Grade Thresholds',
};

function getEntrySessionKey(id: string | null): string | null {
  if (!id) return null;
  const entry = PAPER_BANK_ENTRY_BY_ID.get(id);
  return entry ? `${entry.session} ${entry.year}` : null;
}

interface PaperBankRowProps {
  entry: PaperBankEntry;
  solved: boolean;
  showSessionInMeta: boolean;
  moreMenuOpen: boolean;
  thresholdOpen: boolean;
  thresholdVisible: boolean;
  isCopied: boolean;
  onToggleCompleted: (paperId: string) => void;
  onToggleMoreMenu: (paperId: string) => void;
  onCloseMoreMenu: () => void;
  onToggleThreshold: (paperId: string) => void;
  onEnterThreshold: (paperId: string) => void;
  onLeaveThreshold: (paperId: string) => void;
  onOpenErTraps: (entry: PaperBankEntry) => void;
  onCopyFileName: (entry: PaperBankEntry) => void;
  onOpenLocalPdf: () => void;
}

const PaperBankRow = memo(function PaperBankRow({
  entry,
  solved,
  showSessionInMeta,
  moreMenuOpen,
  thresholdOpen,
  thresholdVisible,
  isCopied,
  onToggleCompleted,
  onToggleMoreMenu,
  onCloseMoreMenu,
  onToggleThreshold,
  onEnterThreshold,
  onLeaveThreshold,
  onOpenErTraps,
  onCopyFileName,
  onOpenLocalPdf,
}: PaperBankRowProps) {
  const thresholdPillClass =
    entry.thresholdTier === 'lower'
      ? 'bg-rose-500/10 border-rose-500/25 text-rose-700 dark:bg-rose-500/16 dark:border-rose-400/30 dark:text-rose-300 hover:bg-rose-500/18 dark:hover:bg-rose-500/24'
      : entry.thresholdTier === 'higher'
        ? 'bg-sky-500/10 border-sky-500/25 text-sky-800 dark:bg-sky-500/16 dark:border-sky-400/30 dark:text-sky-300 hover:bg-sky-500/18 dark:hover:bg-sky-500/24'
        : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-800 dark:bg-emerald-500/16 dark:border-emerald-400/30 dark:text-emerald-300 hover:bg-emerald-500/18 dark:hover:bg-emerald-500/24';

  const tierShortTag =
    entry.thresholdTier === 'lower'
      ? 'Lower GT'
      : entry.thresholdTier === 'higher'
        ? 'Higher GT'
        : null;

  return (
    <div
      className={`relative py-3.5 px-5 last:rounded-b-[22px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-black/[0.015] dark:hover:bg-white/[0.03] hover:z-20 focus-within:z-20 transition-colors ${
        moreMenuOpen || thresholdVisible ? 'z-30' : ''
      }`}
    >
      {/* Left: Checkbox + Code + Filename + Component Label */}
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          role="checkbox"
          aria-checked={solved}
          aria-label={`Mark ${entry.paperCode} completed`}
          onClick={() => onToggleCompleted(entry.id)}
          className={`inline-flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors cursor-pointer shrink-0 ${
            solved
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : 'bg-white/70 dark:bg-white/[0.08] border-black/20 dark:border-white/25 hover:border-emerald-500'
          }`}
        >
          {solved && <Check className="h-3.5 w-3.5 stroke-[2.6]" />}
        </button>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span
              className={`font-mono text-[13.5px] font-semibold ${
                solved
                  ? 'text-emerald-700 dark:text-emerald-400 line-through decoration-emerald-500/45'
                  : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
              }`}
            >
              {entry.paperCode}
            </span>
            <span className="text-[#8E8E93] text-[11px]" aria-hidden="true">•</span>
            <span className="font-mono text-[11.5px] text-[#6E6E73] dark:text-[#98989D] truncate">
              {entry.files.qp}
            </span>
          </div>
          <div className="text-[11px] text-[#8E8E93] dark:text-[#8E8E93] mt-0.5">
            {showSessionInMeta
              ? `${entry.componentLabel} · ${entry.session} ${entry.year} · Var ${entry.variant}`
              : `${entry.componentLabel} · Var ${entry.variant}`}
          </div>
        </div>
      </div>

      {/* Right: Verified Threshold or Official GT Badge + QP|MS|ER|GT Direct Links + ER Traps + ••• Menu */}
      <div className="flex flex-wrap items-center gap-2.5 shrink-0 pl-8 sm:pl-0">
        {/* Threshold or Official GT Badge */}
        {entry.hasVerifiedThreshold &&
        entry.verifiedThresholdA != null &&
        entry.verifiedThresholds ? (
          <div
            className="relative"
            onMouseEnter={() => onEnterThreshold(entry.id)}
            onMouseLeave={() => onLeaveThreshold(entry.id)}
            onFocus={() => onEnterThreshold(entry.id)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                onLeaveThreshold(entry.id);
              }
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleThreshold(entry.id);
              }}
              aria-expanded={thresholdOpen}
              aria-label={`Grade A threshold ${entry.verifiedThresholdA} out of ${entry.maxMarks} (${entry.thresholdAPct}%) for ${entry.paperCode}`}
              title={`Max ${entry.verifiedThresholds.max} · A: ${entry.verifiedThresholds.a} · B: ${entry.verifiedThresholds.b} · C: ${entry.verifiedThresholds.c} · D: ${entry.verifiedThresholds.d} · E: ${entry.verifiedThresholds.e}`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11.5px] font-semibold tabular-nums transition-colors cursor-pointer ${thresholdPillClass}`}
            >
              <span>
                A: {entry.verifiedThresholdA}/{entry.maxMarks} ({entry.thresholdAPct}%)
              </span>
              {tierShortTag && (
                <span className="opacity-85 font-sans text-[10.5px] font-semibold">
                  · {tierShortTag}
                </span>
              )}
            </button>

            {thresholdVisible && (
              <div
                role="region"
                aria-label={`Threshold breakdown for ${entry.paperCode}`}
                onClick={(e) => e.stopPropagation()}
                className="absolute left-0 top-full mt-1.5 z-40 w-[252px] rounded-[14px] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-md border border-black/10 dark:border-white/15 shadow-xl p-2.5"
              >
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#6E6E73] dark:text-[#98989D] mb-1.5">
                  <span className="font-mono">{entry.paperCode}</span>
                  <span className="font-mono tabular-nums">
                    Max {entry.verifiedThresholds.max}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1 text-center font-mono">
                  {(
                    [
                      ['A', entry.verifiedThresholds.a],
                      ['B', entry.verifiedThresholds.b],
                      ['C', entry.verifiedThresholds.c],
                      ['D', entry.verifiedThresholds.d],
                      ['E', entry.verifiedThresholds.e],
                    ] as const
                  ).map(([grade, mark]) => (
                    <div
                      key={grade}
                      className="rounded-lg bg-black/[0.04] dark:bg-white/[0.07] py-1 px-1"
                    >
                      <div className="text-[10px] font-bold text-[#6E6E73] dark:text-[#98989D]">
                        {grade}
                      </div>
                      <div className="text-[12px] font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {mark}
                      </div>
                    </div>
                  ))}
                </div>
                {entry.thresholdComponentAvgPct != null &&
                  entry.thresholdDeltaPct != null &&
                  entry.thresholdTier != null && (
                    <div className="mt-2 pt-1.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[10.5px] font-mono tabular-nums text-[#6E6E73] dark:text-[#98989D]">
                      <span>
                        {entry.shortComponent} avg: {entry.thresholdComponentAvgPct}%
                      </span>
                      <span
                        className={
                          entry.thresholdTier === 'lower'
                            ? 'text-rose-600 dark:text-rose-400 font-semibold'
                            : entry.thresholdTier === 'higher'
                              ? 'text-sky-600 dark:text-sky-400 font-semibold'
                              : 'font-semibold'
                        }
                      >
                        {entry.thresholdDeltaPct > 0
                          ? `+${entry.thresholdDeltaPct}%`
                          : `${entry.thresholdDeltaPct}%`}{' '}
                        ·{' '}
                        {entry.thresholdTier === 'lower'
                          ? 'Tougher'
                          : entry.thresholdTier === 'higher'
                            ? 'Higher'
                            : 'Standard'}
                      </span>
                    </div>
                  )}
              </div>
            )}
          </div>
        ) : (
          <a
            href={getDirectPdfUrl(entry, 'gt')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11.5px] font-semibold bg-purple-500/10 border-purple-500/25 text-purple-700 dark:bg-purple-500/16 dark:border-purple-400/30 dark:text-purple-300 hover:underline transition-colors"
          >
            <span>Official GT ↗</span>
          </a>
        )}

        {/* QP | MS | ER | GT Direct PDF Links in New Tab */}
        <div className="inline-flex items-center gap-1">
          {RESOURCE_TYPES.map((res) => (
            <a
              key={res}
              href={getDirectPdfUrl(entry, res)}
              target="_blank"
              rel="noopener noreferrer"
              title={RESOURCE_TITLES[res]}
              aria-label={`Open ${RESOURCE_TITLES[res]} for ${entry.paperCode}`}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-0.5 ${
                res === 'ms'
                  ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:text-white'
                  : res === 'gt'
                    ? 'bg-[#AF52DE]/10 dark:bg-[#BF5AF2]/18 text-[#7D2CA8] dark:text-[#DA8FFF] hover:bg-[#AF52DE] hover:text-white dark:hover:bg-[#BF5AF2] dark:hover:text-white'
                    : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.1] dark:hover:bg-white/[0.16]'
              }`}
            >
              <span>{res.toUpperCase()}</span>
            </a>
          ))}
        </div>

        {/* ER Traps Button */}
        <button
          type="button"
          onClick={() => onOpenErTraps(entry)}
          className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 hover:bg-amber-500/22 border border-amber-500/25 px-3 py-1 text-[11.5px] font-semibold text-amber-800 dark:text-amber-300 transition-colors cursor-pointer"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>ER Traps</span>
        </button>

        {/* Subtle ••• More Options Menu */}
        <div className="relative">
          <button
            type="button"
            aria-label={`More options for ${entry.paperCode}`}
            aria-expanded={moreMenuOpen}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMoreMenu(entry.id);
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors cursor-pointer"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>

          {moreMenuOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              role="menu"
              className="absolute right-0 top-full mt-1.5 z-30 w-[240px] rounded-[16px] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-md border border-black/[0.1] dark:border-white/[0.16] shadow-xl p-1.5 space-y-1"
            >
              <a
                href={getBestExamHelpUrl(entry, 'qp')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors"
              >
                <span>BestExamHelp Mirror</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
              <button
                type="button"
                onClick={() => onCopyFileName(entry)}
                className="w-full flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors text-left cursor-pointer"
              >
                <span>{isCopied ? 'Copied Filename!' : 'Copy Filename'}</span>
                <Copy className="h-3.5 w-3.5 opacity-75" />
              </button>
              <div className="h-[1px] bg-black/[0.06] dark:bg-white/[0.08] my-1" />
              <button
                type="button"
                onClick={() => {
                  onCloseMoreMenu();
                  onOpenLocalPdf();
                }}
                className="w-full flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-[12px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3]/10 transition-colors text-left cursor-pointer"
              >
                <span>Load into Split-Screen</span>
                <FileUp className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

interface PaperBankSessionCardProps {
  sectionKey: string;
  sectionTitle: string;
  entries: PaperBankEntry[];
  showSessionInMeta: boolean;
  isMounted: boolean;
  estimatedRowHeight: number;
  getCachedBodyHeight: (sectionKey: string) => number | undefined;
  setCachedBodyHeight: (sectionKey: string, height: number) => void;
  registerCardEl: (sectionKey: string, el: HTMLDivElement | null) => void;
  completedSet: Set<string>;
  cardMoreMenuId: string | null;
  cardThresholdId: string | null;
  cardHoveredId: string | null;
  cardCopiedId: string | null;
  onToggleCompleted: (paperId: string) => void;
  onToggleMoreMenu: (paperId: string) => void;
  onCloseMoreMenu: () => void;
  onToggleThreshold: (paperId: string) => void;
  onEnterThreshold: (paperId: string) => void;
  onLeaveThreshold: (paperId: string) => void;
  onOpenErTraps: (entry: PaperBankEntry) => void;
  onCopyFileName: (entry: PaperBankEntry) => void;
  onOpenLocalPdf: () => void;
}

const PaperBankSessionCard = memo(function PaperBankSessionCard({
  sectionKey,
  sectionTitle,
  entries,
  showSessionInMeta,
  isMounted,
  estimatedRowHeight,
  getCachedBodyHeight,
  setCachedBodyHeight,
  registerCardEl,
  completedSet,
  cardMoreMenuId,
  cardThresholdId,
  cardHoveredId,
  cardCopiedId,
  onToggleCompleted,
  onToggleMoreMenu,
  onCloseMoreMenu,
  onToggleThreshold,
  onEnterThreshold,
  onLeaveThreshold,
  onOpenErTraps,
  onCopyFileName,
  onOpenLocalPdf,
}: PaperBankSessionCardProps) {
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (isMounted && bodyRef.current) {
      const h = bodyRef.current.offsetHeight;
      if (h > 0) {
        setCachedBodyHeight(sectionKey, h);
      }
    }
  }, [isMounted, sectionKey, entries.length, setCachedBodyHeight]);

  const setOuterRef = useCallback(
    (el: HTMLDivElement | null) => {
      registerCardEl(sectionKey, el);
    },
    [registerCardEl, sectionKey]
  );

  const placeholderHeight =
    getCachedBodyHeight(sectionKey) ?? entries.length * estimatedRowHeight;

  return (
    <div
      ref={setOuterRef}
      data-section-key={sectionKey}
      className="rounded-[22px] bg-white/90 dark:bg-zinc-900/88 border border-black/[0.06] dark:border-white/[0.1] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)]"
    >
      {/* Section / Session Card Header */}
      <div className="px-5 py-3 rounded-t-[22px] border-b border-black/[0.05] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] flex items-center justify-between gap-2">
        <span className="font-display text-[14.5px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
          {sectionTitle}
        </span>
        <span className="font-mono text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D] px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] shrink-0">
          {entries.length} {entries.length === 1 ? 'paper' : 'papers'}
        </span>
      </div>

      {/* Breathable Horizontal Pill Rows (mounted only when near viewport) */}
      {isMounted ? (
        <div
          ref={bodyRef}
          className="divide-y divide-black/[0.04] dark:divide-white/[0.06]"
        >
          {entries.map((entry) => {
            const solved = completedSet.has(entry.id);
            const moreMenuOpen = cardMoreMenuId === entry.id;
            const thresholdOpen = cardThresholdId === entry.id;
            const thresholdVisible = thresholdOpen || cardHoveredId === entry.id;
            const isCopied = cardCopiedId === entry.id;

            return (
              <PaperBankRow
                key={entry.id}
                entry={entry}
                solved={solved}
                showSessionInMeta={showSessionInMeta}
                moreMenuOpen={moreMenuOpen}
                thresholdOpen={thresholdOpen}
                thresholdVisible={thresholdVisible}
                isCopied={isCopied}
                onToggleCompleted={onToggleCompleted}
                onToggleMoreMenu={onToggleMoreMenu}
                onCloseMoreMenu={onCloseMoreMenu}
                onToggleThreshold={onToggleThreshold}
                onEnterThreshold={onEnterThreshold}
                onLeaveThreshold={onLeaveThreshold}
                onOpenErTraps={onOpenErTraps}
                onCopyFileName={onCopyFileName}
                onOpenLocalPdf={onOpenLocalPdf}
              />
            );
          })}
        </div>
      ) : (
        <div aria-hidden="true" style={{ height: placeholderHeight }} />
      )}
    </div>
  );
});

export const PaperBankView = memo(function PaperBankView({
  activeSubject,
  isActive = true,
  onOpenLocalPdf,
  onOpenDecoderPrefill,
  onPaperCompleted,
}: PaperBankViewProps) {
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [selectedSessions, setSelectedSessions] = useState<ExamSession[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [gtTierFilter, setGtTierFilter] = useState<PaperBankGtFilter>('ALL');
  const [sortBy, setSortBy] = useState<PaperBankSortOption>('newest');
  const [completedOnly, setCompletedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [openDropdown, setOpenDropdown] = useState<'component' | 'session' | 'year' | 'variant' | 'sort' | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedPaperIds());
  const [openMoreMenuId, setOpenMoreMenuId] = useState<string | null>(null);
  const [openThresholdId, setOpenThresholdId] = useState<string | null>(null);
  const [hoveredThresholdId, setHoveredThresholdId] = useState<string | null>(null);
  const [copiedFileNameId, setCopiedFileNameId] = useState<string | null>(null);
  const [erTrapEntry, setErTrapEntry] = useState<PaperBankEntry | null>(null);

  const [visibleSectionKeys, setVisibleSectionKeys] = useState<Set<string> | null>(null);
  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const completedIdsRef = useRef<string[]>(completedIds);
  completedIdsRef.current = completedIds;
  const cardElementsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const intersectingKeysRef = useRef<Set<string>>(new Set());
  const measuredBodyHeightsRef = useRef<Map<string, number>>(new Map());

  // Reset subject-specific filters synchronously during render to avoid a double-render/commit pass
  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setSelectedComponents([]);
    if (activeSubject !== '9701' && activeSubject !== '9702') {
      setSelectedVariants((prev) => prev.filter((v) => v === '1' || v === '2' || v === '3'));
    }
    setOpenDropdown(null);
    setOpenMoreMenuId(null);
    setOpenThresholdId(null);
    setHoveredThresholdId(null);
  }

  useEffect(() => {
    if (!isActive) {
      setOpenDropdown(null);
      setOpenMoreMenuId(null);
      setOpenThresholdId(null);
      setHoveredThresholdId(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMoreMenuId(null);
        setOpenThresholdId(null);
        setHoveredThresholdId(null);
        setOpenDropdown(null);
      }
    };
    const onClick = () => {
      setOpenMoreMenuId(null);
      setOpenThresholdId(null);
      setOpenDropdown(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const subjectPapers = PAPER_BANK_BY_SUBJECT[activeSubject];
  const componentSpecs = SUBJECT_COMPONENT_SPECS[activeSubject];
  const subjectHasUnverified = SUBJECT_HAS_UNVERIFIED[activeSubject];

  const solvedCountForSubject = useMemo(
    () => subjectPapers.reduce((acc, p) => (completedSet.has(p.id) ? acc + 1 : acc), 0),
    [subjectPapers, completedSet]
  );

  const hasFilterCriteria =
    selectedComponents.length > 0 ||
    selectedSessions.length > 0 ||
    selectedYears.length > 0 ||
    selectedVariants.length > 0 ||
    gtTierFilter !== 'ALL' ||
    completedOnly ||
    searchQuery.trim().length > 0;

  // Only include completedSet in filtering dependency when completedOnly is active
  const filterCompletedSet = completedOnly ? completedSet : EMPTY_COMPLETED_SET;

  const filtered = useMemo(() => {
    if (!hasFilterCriteria) {
      return subjectPapers;
    }
    return filterPaperBank(
      subjectPapers,
      {
        subject: activeSubject,
        component: selectedComponents,
        session: selectedSessions,
        year: selectedYears,
        variant: selectedVariants,
        gtTier: gtTierFilter,
        completedOnly,
        searchQuery,
      },
      filterCompletedSet
    );
  }, [
    hasFilterCriteria,
    subjectPapers,
    activeSubject,
    selectedComponents,
    selectedSessions,
    selectedYears,
    selectedVariants,
    gtTierFilter,
    completedOnly,
    searchQuery,
    filterCompletedSet,
  ]);

  // Group filtered papers by Exam Session & Year (O(1) precomputed reference when unfiltered)
  const groupedSessions = useMemo(() => {
    if (sortBy !== 'newest') return [];
    if (filtered === subjectPapers) {
      return GROUPED_SESSIONS_BY_SUBJECT[activeSubject];
    }
    return groupPaperBankBySession(filtered);
  }, [sortBy, filtered, subjectPapers, activeSubject]);

  // Flat GT-sorted sections (Verified sorted by A%, unverified cleanly grouped at bottom)
  const gtSortedSections = useMemo(() => {
    if (sortBy === 'newest') return null;
    const sorted = sortPaperBank(filtered, sortBy);
    const verifiedEntries = sorted.filter(
      (entry) => entry.hasVerifiedThreshold && entry.thresholdAPctExact != null
    );
    const unverifiedEntries = sorted.filter(
      (entry) => !entry.hasVerifiedThreshold || entry.thresholdAPctExact == null
    );
    return { verifiedEntries, unverifiedEntries };
  }, [filtered, sortBy]);

  const toggleComponent = (val: string) => {
    setSelectedComponents((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const toggleSession = (val: ExamSession) => {
    setSelectedSessions((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const toggleYear = (val: string) => {
    setSelectedYears((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const toggleVariant = (val: string) => {
    setSelectedVariants((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const resetFilters = () => {
    setSelectedComponents([]);
    setSelectedSessions([]);
    setSelectedYears([]);
    setSelectedVariants([]);
    setGtTierFilter('ALL');
    setSortBy('newest');
    setCompletedOnly(false);
    setSearchQuery('');
    setOpenDropdown(null);
  };

  const hasActiveFilters = hasFilterCriteria || sortBy !== 'newest';

  const toggleCompleted = useCallback(
    (paperId: string) => {
      const prev = completedIdsRef.current;
      const alreadyCompleted = prev.includes(paperId);
      const next = alreadyCompleted
        ? prev.filter((id) => id !== paperId)
        : [...prev, paperId];
      completedIdsRef.current = next;
      setCompletedIds(next);
      saveCompletedPaperIds(next);
      if (!alreadyCompleted) {
        onPaperCompleted?.(paperId);
      }
    },
    [onPaperCompleted]
  );

  const handleToggleMoreMenu = useCallback((paperId: string) => {
    setOpenThresholdId(null);
    setOpenMoreMenuId((prev) => (prev === paperId ? null : paperId));
  }, []);

  const handleCloseMoreMenu = useCallback(() => {
    setOpenMoreMenuId(null);
  }, []);

  const handleToggleThreshold = useCallback((paperId: string) => {
    setOpenMoreMenuId(null);
    setOpenThresholdId((prev) => (prev === paperId ? null : paperId));
  }, []);

  const handleEnterThreshold = useCallback((paperId: string) => {
    setHoveredThresholdId(paperId);
  }, []);

  const handleLeaveThreshold = useCallback((paperId: string) => {
    setHoveredThresholdId((prev) => (prev === paperId ? null : prev));
  }, []);

  const handleOpenErTraps = useCallback((entry: PaperBankEntry) => {
    setErTrapEntry(entry);
  }, []);

  const handleCopyFileName = useCallback(async (entry: PaperBankEntry) => {
    try {
      await navigator.clipboard.writeText(entry.files.qp);
      setCopiedFileNameId(entry.id);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedFileNameId(null), 1800);
    } catch {
      // ignore
    }
  }, []);

  const componentButtonLabel = useMemo(() => {
    if (selectedComponents.length === 0) return 'Component';
    if (selectedComponents.length === 1) {
      const spec = componentSpecs.find((c) => String(c.number) === selectedComponents[0]);
      return spec ? spec.shortLabel : `Component (${selectedComponents.length})`;
    }
    return `Component (${selectedComponents.length})`;
  }, [selectedComponents, componentSpecs]);

  const sessionButtonLabel = useMemo(() => {
    if (selectedSessions.length === 0) return 'Session';
    if (selectedSessions.length === 1) {
      if (selectedSessions[0] === 'Feb/March') return 'F/M';
      if (selectedSessions[0] === 'May/June') return 'M/J';
      if (selectedSessions[0] === 'Oct/Nov') return 'O/N';
      return selectedSessions[0];
    }
    return `Session (${selectedSessions.length})`;
  }, [selectedSessions]);

  const yearButtonLabel = useMemo(() => {
    if (selectedYears.length === 0) return 'Year';
    if (selectedYears.length === 1) return selectedYears[0];
    if (selectedYears.length === 2) {
      const sorted = [...selectedYears].sort((a, b) => Number(b) - Number(a));
      return `${sorted[0]}, ${sorted[1]}`;
    }
    return `Year (${selectedYears.length})`;
  }, [selectedYears]);

  const variantButtonLabel = useMemo(() => {
    if (selectedVariants.length === 0) return 'Variant';
    const sorted = [...selectedVariants].sort();
    return `Variant ${sorted.join(', ')}`;
  }, [selectedVariants]);

  const sortButtonLabel = useMemo(() => {
    const parts: string[] = [];
    if (gtTierFilter === 'lower') parts.push('Lower GT');
    else if (gtTierFilter === 'standard') parts.push('Standard GT');
    else if (gtTierFilter === 'higher') parts.push('Higher GT');

    if (sortBy === 'lowest_gt') parts.push('Lowest GT %');
    else if (sortBy === 'highest_gt') parts.push('Highest GT %');

    return parts.length > 0 ? parts.join(' · ') : 'Sort / GT';
  }, [gtTierFilter, sortBy]);

  const componentOptions = useMemo(
    () =>
      componentSpecs.map((spec) => ({
        value: String(spec.number),
        label: `${spec.shortLabel} · ${spec.label}`,
      })),
    [componentSpecs]
  );

  const sessionOptions: Array<{ value: ExamSession; label: string }> = [
    { value: 'Feb/March', label: 'Feb/March (F/M)' },
    { value: 'May/June', label: 'May/June (M/J)' },
    { value: 'Oct/Nov', label: 'Oct/Nov (O/N)' },
  ];

  const yearOptions = useMemo(
    () =>
      PAPER_BANK_YEARS.map((y) => ({
        value: String(y),
        label: String(y),
      })),
    []
  );

  const variantOptions = useMemo(
    () =>
      activeSubject === '9701'
        ? [
            { value: '1', label: 'Variant 1' },
            { value: '2', label: 'Variant 2' },
            { value: '3', label: 'Variant 3' },
            { value: '4', label: 'Variant 4 (P3)' },
            { value: '5', label: 'Variant 5 (P3)' },
          ]
        : activeSubject === '9702'
          ? [
              { value: '1', label: 'Variant 1' },
              { value: '2', label: 'Variant 2' },
              { value: '3', label: 'Variant 3' },
              { value: '4', label: 'Variant 4 (P3)' },
              { value: '5', label: 'Variant 5 (P3)' },
              { value: '6', label: 'Variant 6 (P3)' },
              { value: '7', label: 'Variant 7 (P3)' },
              { value: '8', label: 'Variant 8 (P3)' },
            ]
          : [
              { value: '1', label: 'Variant 1' },
              { value: '2', label: 'Variant 2' },
              { value: '3', label: 'Variant 3' },
            ],
    [activeSubject]
  );

  const sectionsToRender = useMemo(() => {
    const CHUNK_SIZE = 25;
    if (gtSortedSections) {
      const sections: Array<readonly [string, string, PaperBankEntry[], boolean]> = [];
      const pushChunked = (baseTitle: string, keyPrefix: string, list: PaperBankEntry[]) => {
        if (list.length <= CHUNK_SIZE) {
          sections.push([keyPrefix, baseTitle, list, true]);
          return;
        }
        for (let i = 0; i < list.length; i += CHUNK_SIZE) {
          const slice = list.slice(i, i + CHUNK_SIZE);
          const rangeTitle = `${baseTitle} (${i + 1}–${i + slice.length} of ${list.length})`;
          sections.push([`${keyPrefix}:${i}`, rangeTitle, slice, true]);
        }
      };
      if (gtSortedSections.verifiedEntries.length > 0) {
        pushChunked(
          sortBy === 'lowest_gt'
            ? 'Lowest Grade A % · Toughest First'
            : 'Highest Grade A % · Highest Cutoff First',
          `gt-${sortBy}`,
          gtSortedSections.verifiedEntries
        );
      }
      if (subjectHasUnverified && gtSortedSections.unverifiedEntries.length > 0) {
        pushChunked(
          'Official GT Archive (Unverified Cutoff)',
          'gt-unverified',
          gtSortedSections.unverifiedEntries
        );
      }
      return sections;
    }
    return groupedSessions.map(
      ([sessionTitle, entries]) => [sessionTitle, sessionTitle, entries, false] as const
    );
  }, [gtSortedSections, groupedSessions, sortBy, subjectHasUnverified]);

  const listGenerationKey = useMemo(
    () =>
      `${activeSubject}|${sortBy}|${gtTierFilter}|${completedOnly ? 1 : 0}|${searchQuery}|${selectedComponents.join(',')}|${selectedSessions.join(',')}|${selectedYears.join(',')}|${selectedVariants.join(',')}`,
    [
      activeSubject,
      sortBy,
      gtTierFilter,
      completedOnly,
      searchQuery,
      selectedComponents,
      selectedSessions,
      selectedYears,
      selectedVariants,
    ]
  );

  const [prevListGenKey, setPrevListGenKey] = useState(listGenerationKey);
  if (prevListGenKey !== listGenerationKey) {
    setPrevListGenKey(listGenerationKey);
    setVisibleSectionKeys(null);
  }

  useLayoutEffect(() => {
    measuredBodyHeightsRef.current.clear();
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [listGenerationKey]);

  const registerCardEl = useCallback((sectionKey: string, el: HTMLDivElement | null) => {
    const prev = cardElementsRef.current.get(sectionKey);
    if (prev && prev !== el) {
      observerRef.current?.unobserve(prev);
      cardElementsRef.current.delete(sectionKey);
    }
    if (el) {
      cardElementsRef.current.set(sectionKey, el);
      observerRef.current?.observe(el);
    }
  }, []);

  const getCachedBodyHeight = useCallback(
    (sectionKey: string) => measuredBodyHeightsRef.current.get(sectionKey),
    []
  );

  const setCachedBodyHeight = useCallback((sectionKey: string, height: number) => {
    measuredBodyHeightsRef.current.set(sectionKey, height);
  }, []);

  useEffect(() => {
    if (!isActive || typeof IntersectionObserver === 'undefined') return;
    const rootEl = containerRef.current;
    if (!rootEl) return;

    const intersecting = intersectingKeysRef.current;
    intersecting.clear();

    const observer = new IntersectionObserver(
      (obsEntries) => {
        let changed = false;
        for (const obsEntry of obsEntries) {
          const key = (obsEntry.target as HTMLElement).dataset.sectionKey;
          if (!key) continue;
          if (obsEntry.isIntersecting) {
            if (!intersecting.has(key)) {
              intersecting.add(key);
              changed = true;
            }
          } else if (intersecting.has(key)) {
            intersecting.delete(key);
            changed = true;
          }
        }
        if (changed) {
          setVisibleSectionKeys(new Set(intersecting));
        }
      },
      {
        root: rootEl,
        rootMargin: '650px 0px',
        threshold: 0,
      }
    );

    observerRef.current = observer;
    for (const el of cardElementsRef.current.values()) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      if (observerRef.current === observer) {
        observerRef.current = null;
      }
      intersecting.clear();
    };
  }, [isActive, listGenerationKey]);

  const estimatedRowHeight =
    typeof window !== 'undefined' && window.innerWidth < 640 ? 104 : 67;

  const openMoreMenuSessionKey =
    sortBy === 'newest' ? getEntrySessionKey(openMoreMenuId) : null;
  const openThresholdSessionKey =
    sortBy === 'newest' ? getEntrySessionKey(openThresholdId) : null;
  const hoveredSessionKey =
    sortBy === 'newest' ? getEntrySessionKey(hoveredThresholdId) : null;
  const copiedSessionKey =
    sortBy === 'newest' ? getEntrySessionKey(copiedFileNameId) : null;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      {/* Instant Multi-Filter Bar */}
      <div className="relative z-30 apple-card rounded-[16px] px-3.5 py-3 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[180px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search paper bank by code or filename"
              placeholder="Search code or file (e.g. 9701_s24_qp_22)..."
              className="w-full h-8.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-3.5 text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
            />
          </div>

          {/* Multi-Select Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Component Multi-Select */}
            <div className="relative">
              <button
                type="button"
                aria-label="Filter by component"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'component'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((curr) => (curr === 'component' ? null : 'component'));
                }}
                className={`inline-flex h-8.5 items-center gap-1.5 rounded-full pl-3.5 pr-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  openDropdown === 'component'
                    ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF] border-transparent'
                    : selectedComponents.length > 0
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#0A84FF] border-[#0071E3]/30 dark:border-[#0A84FF]/35'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] border-transparent hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <span>{componentButtonLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#8E8E93] transition-transform duration-200 ${
                    openDropdown === 'component' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'component' && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 top-full mt-1.5 z-50 min-w-[210px] max-h-72 overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 border border-black/10 dark:border-white/15 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={selectedComponents.length === 0}
                    onClick={() => setSelectedComponents([])}
                    className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span>All Components</span>
                    {selectedComponents.length === 0 && (
                      <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                    )}
                  </button>
                  <div className="my-1 border-t border-black/5 dark:border-white/10" />
                  {componentOptions.map((opt) => {
                    const isSelected = selectedComponents.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={isSelected}
                        onClick={() => toggleComponent(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Session Multi-Select */}
            <div className="relative">
              <button
                type="button"
                aria-label="Filter by session"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'session'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((curr) => (curr === 'session' ? null : 'session'));
                }}
                className={`inline-flex h-8.5 items-center gap-1.5 rounded-full pl-3.5 pr-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  openDropdown === 'session'
                    ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF] border-transparent'
                    : selectedSessions.length > 0
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#0A84FF] border-[#0071E3]/30 dark:border-[#0A84FF]/35'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] border-transparent hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <span>{sessionButtonLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#8E8E93] transition-transform duration-200 ${
                    openDropdown === 'session' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'session' && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 top-full mt-1.5 z-50 min-w-[190px] max-h-72 overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 border border-black/10 dark:border-white/15 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={selectedSessions.length === 0}
                    onClick={() => setSelectedSessions([])}
                    className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span>All Sessions</span>
                    {selectedSessions.length === 0 && (
                      <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                    )}
                  </button>
                  <div className="my-1 border-t border-black/5 dark:border-white/10" />
                  {sessionOptions.map((opt) => {
                    const isSelected = selectedSessions.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={isSelected}
                        onClick={() => toggleSession(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Year Multi-Select */}
            <div className="relative">
              <button
                type="button"
                aria-label="Filter by year"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'year'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((curr) => (curr === 'year' ? null : 'year'));
                }}
                className={`inline-flex h-8.5 items-center gap-1.5 rounded-full pl-3.5 pr-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  openDropdown === 'year'
                    ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF] border-transparent'
                    : selectedYears.length > 0
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#0A84FF] border-[#0071E3]/30 dark:border-[#0A84FF]/35'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] border-transparent hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <span>{yearButtonLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#8E8E93] transition-transform duration-200 ${
                    openDropdown === 'year' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'year' && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 top-full mt-1.5 z-50 min-w-[150px] max-h-72 overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 border border-black/10 dark:border-white/15 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={selectedYears.length === 0}
                    onClick={() => setSelectedYears([])}
                    className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span>All Years</span>
                    {selectedYears.length === 0 && (
                      <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                    )}
                  </button>
                  <div className="my-1 border-t border-black/5 dark:border-white/10" />
                  {yearOptions.map((opt) => {
                    const isSelected = selectedYears.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={isSelected}
                        onClick={() => toggleYear(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <span className="tabular-nums">{opt.label}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Variant Multi-Select */}
            <div className="relative">
              <button
                type="button"
                aria-label="Filter by variant"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'variant'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((curr) => (curr === 'variant' ? null : 'variant'));
                }}
                className={`inline-flex h-8.5 items-center gap-1.5 rounded-full pl-3.5 pr-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  openDropdown === 'variant'
                    ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF] border-transparent'
                    : selectedVariants.length > 0
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#0A84FF] border-[#0071E3]/30 dark:border-[#0A84FF]/35'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] border-transparent hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <span>{variantButtonLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#8E8E93] transition-transform duration-200 ${
                    openDropdown === 'variant' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'variant' && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 top-full mt-1.5 z-50 min-w-[160px] max-h-72 overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 border border-black/10 dark:border-white/15 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={selectedVariants.length === 0}
                    onClick={() => setSelectedVariants([])}
                    className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span>All Variants</span>
                    {selectedVariants.length === 0 && (
                      <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                    )}
                  </button>
                  <div className="my-1 border-t border-black/5 dark:border-white/10" />
                  {variantOptions.map((opt) => {
                    const isSelected = selectedVariants.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={isSelected}
                        onClick={() => toggleVariant(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sort / GT Filter Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-label="Sort and filter by grade threshold difficulty"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'sort'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((curr) => (curr === 'sort' ? null : 'sort'));
                }}
                className={`inline-flex h-8.5 items-center gap-1.5 rounded-full pl-3 pr-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  openDropdown === 'sort'
                    ? 'ring-2 ring-[#0071E3] dark:ring-[#0A84FF] border-transparent'
                    : sortBy !== 'newest' || gtTierFilter !== 'ALL'
                      ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#0A84FF] border-[#0071E3]/30 dark:border-[#0A84FF]/35'
                      : 'bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] border-transparent hover:bg-black/[0.08] dark:hover:bg-white/[0.14]'
                }`}
              >
                <ArrowUpDown className="h-3.5 w-3.5 opacity-80 shrink-0" />
                <span>{sortButtonLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#8E8E93] transition-transform duration-200 ${
                    openDropdown === 'sort' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'sort' && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 md:left-auto md:right-0 top-full mt-1.5 z-50 w-[264px] max-w-[calc(100vw-2rem)] max-h-[min(460px,75vh)] overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 border border-black/10 dark:border-white/15 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93]">
                    Sort Order
                  </div>
                  {(
                    [
                      { value: 'newest', label: 'Newest First (Default)' },
                      { value: 'lowest_gt', label: 'Lowest Grade A % (Toughest First)' },
                      { value: 'highest_gt', label: 'Highest Grade A % (Highest Cutoff First)' },
                    ] as const
                  ).map((opt) => {
                    const isSelected = sortBy === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => setSortBy(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <span className="leading-snug">{opt.label}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}

                  <div className="my-1.5 border-t border-black/5 dark:border-white/10" />
                  <div className="px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93]">
                    Threshold Difficulty
                  </div>
                  {(
                    [
                      { value: 'ALL', label: 'All Thresholds', hint: 'All verified papers' },
                      { value: 'lower', label: 'Lower GT (Tougher)', hint: '≤ -4% vs component avg' },
                      { value: 'standard', label: 'Standard GT', hint: 'Within ±4% of avg' },
                      { value: 'higher', label: 'Higher GT', hint: '≥ +4% vs component avg' },
                    ] as const
                  ).map((opt) => {
                    const isSelected = gtTierFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => setGtTierFilter(opt.value)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        <div className="min-w-0">
                          <div className="leading-snug">{opt.label}</div>
                          <div className="text-[10.5px] text-[#8E8E93] font-normal">
                            {opt.hint}
                          </div>
                        </div>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0 ml-2" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setCompletedOnly((v) => !v)}
              aria-pressed={completedOnly}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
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
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3]/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Acronym Legend Above Paper Bank List */}
      <div className="px-1.5 text-[11.5px] text-[#6E6E73] dark:text-[#98989D] shrink-0">
        QP: Question Paper · MS: Mark Scheme · ER: Examiner Report · GT: Grade Thresholds
      </div>

      {/* Main Grouped Apple Session Cards Container */}
      <div ref={containerRef} className="flex-1 min-h-0 overflow-y-auto space-y-4 pr-1">
        {filtered.length === 0 ? (
          <div className="apple-card rounded-[20px] p-12 text-center space-y-3">
            <div className="text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No papers match those filters
            </div>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] max-w-sm mx-auto">
              {gtTierFilter !== 'ALL'
                ? `No verified Grade Threshold papers match "${gtTierFilter === 'lower' ? 'Lower GT (Tougher)' : gtTierFilter === 'higher' ? 'Higher GT' : 'Standard GT'}" for ${activeSubject} with the current filters.`
                : activeSubject === '9701' || activeSubject === '9702'
                  ? `Note: Feb/March uses Variant 2 (Paper 33 Practical uses Variant 3), and Oct/Nov Practical excludes Variant 2. Try clearing filters to see all ${subjectPapers.length} ${activeSubject} papers (2016–2026).`
                  : `Note: Feb/March sessions only use Variant 2. Try clearing filters to see all ${subjectPapers.length} ${activeSubject} papers (2016–2026).`}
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
          sectionsToRender.map(([sectionKey, sectionTitle, entries, showSessionInMeta], idx) => {
            const cardMoreMenuId = !openMoreMenuId
              ? null
              : showSessionInMeta
                ? entries.some((e) => e.id === openMoreMenuId)
                  ? openMoreMenuId
                  : null
                : openMoreMenuSessionKey === sectionTitle
                  ? openMoreMenuId
                  : null;
            const cardThresholdId = !openThresholdId
              ? null
              : showSessionInMeta
                ? entries.some((e) => e.id === openThresholdId)
                  ? openThresholdId
                  : null
                : openThresholdSessionKey === sectionTitle
                  ? openThresholdId
                  : null;
            const cardHoveredId = !hoveredThresholdId
              ? null
              : showSessionInMeta
                ? entries.some((e) => e.id === hoveredThresholdId)
                  ? hoveredThresholdId
                  : null
                : hoveredSessionKey === sectionTitle
                  ? hoveredThresholdId
                  : null;
            const cardCopiedId = !copiedFileNameId
              ? null
              : showSessionInMeta
                ? entries.some((e) => e.id === copiedFileNameId)
                  ? copiedFileNameId
                  : null
                : copiedSessionKey === sectionTitle
                  ? copiedFileNameId
                  : null;

            const isMounted =
              filtered.length <= 45 ||
              Boolean(cardMoreMenuId || cardThresholdId || cardHoveredId) ||
              (visibleSectionKeys === null
                ? idx < 2
                : visibleSectionKeys.has(sectionKey) || (idx < 2 && visibleSectionKeys.size === 0));

            return (
              <PaperBankSessionCard
                key={sectionKey}
                sectionKey={sectionKey}
                sectionTitle={sectionTitle}
                entries={entries}
                showSessionInMeta={showSessionInMeta}
                isMounted={isMounted}
                estimatedRowHeight={estimatedRowHeight}
                getCachedBodyHeight={getCachedBodyHeight}
                setCachedBodyHeight={setCachedBodyHeight}
                registerCardEl={registerCardEl}
                completedSet={completedSet}
                cardMoreMenuId={cardMoreMenuId}
                cardThresholdId={cardThresholdId}
                cardHoveredId={cardHoveredId}
                cardCopiedId={cardCopiedId}
                onToggleCompleted={toggleCompleted}
                onToggleMoreMenu={handleToggleMoreMenu}
                onCloseMoreMenu={handleCloseMoreMenu}
                onToggleThreshold={handleToggleThreshold}
                onEnterThreshold={handleEnterThreshold}
                onLeaveThreshold={handleLeaveThreshold}
                onOpenErTraps={handleOpenErTraps}
                onCopyFileName={handleCopyFileName}
                onOpenLocalPdf={onOpenLocalPdf}
              />
            );
          })
        )}
      </div>

      {erTrapEntry && (
        <ErTrapsModal
          entry={erTrapEntry}
          isActive={isActive}
          onClose={() => setErTrapEntry(null)}
          onPracticeInDecoder={onOpenDecoderPrefill}
        />
      )}
    </div>
  );
});

