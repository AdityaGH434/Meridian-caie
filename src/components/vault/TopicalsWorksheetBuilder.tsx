import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileCheck2,
  FileText,
  FileWarning,
  Loader2,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode } from '../../types/caie';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';
import { PdfCanvasViewer } from './PdfCanvasViewer';
import {
  TOPICAL_COUNT_PRESETS,
  TOPICAL_YEARS,
  buildTopicLevelMap,
  buildTopicalMarkSchemePdf,
  buildTopicalWorksheetPdf,
  clampQuestionCount,
  clearPracticedIds,
  computeWorksheetStats,
  createTopicalPdfViewerUrl,
  fetchCdnManifest,
  filterTopicalEntries,
  formatActiveFilterSummary,
  getComponentDisplayLabel,
  getSubjectTopicalComponents,
  hasMarkSchemeContent,
  loadPracticedIds,
  loadTopicalsBundleFile,
  recordPracticedIds,
  savePracticedIds,
  saveTopicalPdfRecord,
  triggerPdfDownload,
  type CdnManifestResult,
  type LoadedLocalBundle,
  type TopicalComponentFilter,
  type TopicalLevelFilter,
  type TopicalQuestionEntry,
  type TopicalRetentionFilter,
} from '../../utils/topicalPdfBuilder';

interface TopicalsWorksheetBuilderProps {
  activeSubject: SubjectCode;
  onSelectSubject?: (code: SubjectCode) => void;
  jumpTopicId?: string | null;
  jumpReqId?: number;
  onSwitchToAnnotated?: () => void;
  onOpenSyllabusTopic: (topicId: string) => void;
  onAvailableCountChange?: (count: number) => void;
}

const ALL_YEARS_ARRAY: number[] = [...TOPICAL_YEARS];
const TOPICALS_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/AdityaGH434/meridian-topicals-data@main';

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];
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

export const TopicalsWorksheetBuilder = memo(function TopicalsWorksheetBuilder({
  activeSubject,
  onSelectSubject,
  jumpTopicId,
  jumpReqId = 0,
  onOpenSyllabusTopic,
  onAvailableCountChange,
}: TopicalsWorksheetBuilderProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const chapterPopoverRef = useRef<HTMLDivElement | null>(null);
  const lastJumpReqIdRef = useRef<number>(jumpReqId);
  const cdnCacheRef = useRef<Partial<Record<SubjectCode, CdnManifestResult>>>({});

  // Filter state
  const [levelFilter, setLevelFilter] = useState<TopicalLevelFilter>('ALL');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(() =>
    jumpTopicId && subjectMeta.topics.some((t) => t.id === jumpTopicId) ? [jumpTopicId] : []
  );
  const [componentFilter, setComponentFilter] = useState<TopicalComponentFilter>('ALL');
  const [selectedYears, setSelectedYears] = useState<number[]>(ALL_YEARS_ARRAY);
  const [retentionFilter, setRetentionFilter] = useState<TopicalRetentionFilter>('ALL');
  const [requestedCount, setRequestedCount] = useState<number>(10);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);

  // Popover UI state
  const [chapterPopoverOpen, setChapterPopoverOpen] = useState(false);
  const [chapterSearch, setChapterSearch] = useState('');

  // Manifest & local bundle state
  const [cdnState, setCdnState] = useState<CdnManifestResult>(() => ({
    status: 'unconfigured',
    manifest: null,
    baseUrl: TOPICALS_CDN_BASE,
    message: `Connecting to ${activeSubject} remote topicals manifest...`,
  }));
  const [cdnLoading, setCdnLoading] = useState<boolean>(() => Boolean(TOPICALS_CDN_BASE));
  const [localBundle, setLocalBundle] = useState<LoadedLocalBundle | null>(null);
  const [bundleLoading, setBundleLoading] = useState(false);
  const [bundleError, setBundleError] = useState<string | null>(null);

  // Zero-sign-up localStorage retention tracking
  const [practicedIds, setPracticedIds] = useState<Set<string>>(() => loadPracticedIds());

  // PDF generation & preview state
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildError, setBuildError] = useState<string | null>(null);
  const [lastBuild, setLastBuild] = useState<{
    fileName: string;
    title: string;
    pdfBytes: Uint8Array;
    viewerId: string | null;
    viewerUrl: string | null;
    msViewerId: string | null;
    msViewerUrl: string | null;
    msFileName: string | null;
    includedCount: number;
    missingCount: number;
    pageCount: number;
    totalMarks: number;
    estimatedMinutes: number;
  } | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Track subject changes synchronously so stale chapter/component filters never linger
  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);
  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setComponentFilter('ALL');
    setLevelFilter('ALL');
    setChapterSearch('');
    setChapterPopoverOpen(false);
    setLastBuild(null);
    setPreviewOpen(false);
    setBuildError(null);
    setSelectedChapterIds(
      jumpTopicId && subjectMeta.topics.some((t) => t.id === jumpTopicId) ? [jumpTopicId] : []
    );
  }

  // Handle explicit Syllabus -> Vault -> Topicals topic handoff jumps
  useEffect(() => {
    if (!jumpTopicId || jumpReqId === lastJumpReqIdRef.current) return;
    lastJumpReqIdRef.current = jumpReqId;
    if (subjectMeta.topics.some((t) => t.id === jumpTopicId)) {
      setLevelFilter('ALL');
      setComponentFilter('ALL');
      setRetentionFilter('ALL');
      setSelectedYears(ALL_YEARS_ARRAY);
      setSelectedChapterIds([jumpTopicId]);
    }
  }, [jumpTopicId, jumpReqId, subjectMeta.topics]);

  // Fetch per-subject live jsDelivr CDN manifest whenever activeSubject changes
  useEffect(() => {
    const baseUrl = TOPICALS_CDN_BASE;
    if (!baseUrl) {
      setCdnLoading(false);
      return;
    }
    const cached = cdnCacheRef.current[activeSubject];
    if (cached && cached.status === 'loaded') {
      setCdnState(cached);
      setCdnLoading(false);
      return;
    }
    let cancelled = false;
    setCdnLoading(true);
    setCdnState({
      status: 'unconfigured',
      manifest: null,
      baseUrl,
      message: `Checking ${baseUrl}/topicals_${activeSubject}.json...`,
    });
    fetchCdnManifest(baseUrl, activeSubject).then((result) => {
      if (cancelled) return;
      if (result.status === 'loaded') {
        cdnCacheRef.current[activeSubject] = result;
      }
      setCdnState(result);
      setCdnLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeSubject]);

  const previewPdfFile = useMemo(() => {
    if (!lastBuild) return null;
    const copy = new Uint8Array(lastBuild.pdfBytes.byteLength);
    copy.set(lastBuild.pdfBytes);
    return new File([copy], lastBuild.fileName, { type: 'application/pdf' });
  }, [lastBuild]);

  // Close chapter multi-select popover on outside click or Escape
  useEffect(() => {
    if (!chapterPopoverOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (chapterPopoverRef.current && !chapterPopoverRef.current.contains(e.target as Node)) {
        setChapterPopoverOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChapterPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [chapterPopoverOpen]);

  // Active manifest entries (prefer loaded local bundle; otherwise CDN manifest)
  const activeEntries = useMemo<TopicalQuestionEntry[]>(() => {
    if (localBundle) return localBundle.manifest.questions;
    if (cdnState.manifest) return cdnState.manifest.questions;
    return [];
  }, [localBundle, cdnState.manifest]);

  const activeSourceLabel = localBundle
    ? `Local bundle: ${localBundle.fileName}`
    : cdnState.status === 'loaded'
      ? `CDN manifest (${cdnState.baseUrl})`
      : null;

  const subjectIndexedCount = useMemo(
    () =>
      activeEntries.filter(
        (e) => e.subject === activeSubject && e.year >= 2022 && e.year <= 2026
      ).length,
    [activeEntries, activeSubject]
  );

  const topicLevelMap = useMemo(
    () => buildTopicLevelMap(subjectMeta.topics),
    [subjectMeta.topics]
  );

  const chapterLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of subjectMeta.topics) {
      map[t.id] = `${t.code} ${t.title}`;
    }
    return map;
  }, [subjectMeta.topics]);

  const visiblePopoverChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return subjectMeta.topics.filter((t) => {
      if (
        levelFilter !== 'ALL' &&
        t.level !== levelFilter &&
        !selectedChapterIds.includes(t.id)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        t.code.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q)
      );
    });
  }, [subjectMeta.topics, levelFilter, selectedChapterIds, chapterSearch]);

  const matchingEntries = useMemo(
    () =>
      filterTopicalEntries(
        activeEntries,
        {
          subject: activeSubject,
          level: levelFilter,
          chapterIds: selectedChapterIds,
          component: componentFilter,
          years: selectedYears,
          retention: retentionFilter,
        },
        practicedIds,
        topicLevelMap
      ),
    [
      activeEntries,
      activeSubject,
      levelFilter,
      selectedChapterIds,
      componentFilter,
      selectedYears,
      retentionFilter,
      practicedIds,
      topicLevelMap,
    ]
  );

  const availableCount = matchingEntries.length;

  useEffect(() => {
    onAvailableCountChange?.(availableCount);
  }, [availableCount, onAvailableCountChange]);

  // Preset clamping & safe slider value
  const effectiveCount = clampQuestionCount(requestedCount, availableCount);

  const selectedEntries = useMemo(
    () => (effectiveCount > 0 ? matchingEntries.slice(0, effectiveCount) : []),
    [matchingEntries, effectiveCount]
  );

  const worksheetStats = useMemo(
    () => computeWorksheetStats(selectedEntries),
    [selectedEntries]
  );

  const selectedChapterObjects = useMemo(
    () => subjectMeta.topics.filter((t) => selectedChapterIds.includes(t.id)),
    [subjectMeta.topics, selectedChapterIds]
  );

  const activeFilterSummary = useMemo(
    () =>
      formatActiveFilterSummary({
        subject: activeSubject,
        subjectName: subjectMeta.name,
        selectedChapters: selectedChapterObjects,
        totalChaptersInSubject: subjectMeta.topics.length,
        years: selectedYears,
        component: componentFilter,
        level: levelFilter,
        retention: retentionFilter,
      }),
    [
      activeSubject,
      subjectMeta.name,
      subjectMeta.topics.length,
      selectedChapterObjects,
      selectedYears,
      componentFilter,
      levelFilter,
      retentionFilter,
    ]
  );

  const practicedInSubjectCount = useMemo(() => {
    if (practicedIds.size === 0) return 0;
    const prefix = `${activeSubject}-`;
    let count = 0;
    for (const id of practicedIds) {
      if (id.startsWith(prefix) || activeEntries.some((e) => e.id === id && e.subject === activeSubject)) {
        count += 1;
      }
    }
    return count;
  }, [practicedIds, activeSubject, activeEntries]);

  const toggleChapterId = useCallback((id: string) => {
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleSelectAllChapters = useCallback(() => {
    const ids = visiblePopoverChapters.map((t) => t.id);
    setSelectedChapterIds((prev) => [...new Set([...prev, ...ids])]);
  }, [visiblePopoverChapters]);

  const handleClearChapters = useCallback(() => {
    setSelectedChapterIds([]);
  }, []);

  const toggleYear = useCallback((year: number) => {
    setSelectedYears((prev) => {
      if (prev.includes(year)) {
        if (prev.length === 1) return prev;
        return prev.filter((y) => y !== year);
      }
      return [...prev, year].sort((a, b) => a - b);
    });
  }, []);

  const handleResetFilters = useCallback(() => {
    setLevelFilter('ALL');
    setSelectedChapterIds([]);
    setComponentFilter('ALL');
    setSelectedYears(ALL_YEARS_ARRAY);
    setRetentionFilter('ALL');
  }, []);

  const handleBundleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      setBundleLoading(true);
      setBundleError(null);
      setBuildError(null);
      try {
        const loaded = await loadTopicalsBundleFile(file);
        setLocalBundle(loaded);
        const matchForSubject = loaded.manifest.questions.filter(
          (q) => q.subject === activeSubject
        ).length;
        if (matchForSubject > 0) {
          setRequestedCount((prev) => clampQuestionCount(Math.max(prev, 10), matchForSubject));
        }
      } catch (err) {
        setBundleError(
          err instanceof Error ? err.message : 'Unable to load the selected topicals bundle.'
        );
      } finally {
        setBundleLoading(false);
      }
    },
    [activeSubject]
  );

  const handleRemoveLocalBundle = useCallback(() => {
    setLocalBundle(null);
    setBundleError(null);
  }, []);

  const handleTogglePracticed = useCallback((entryId: string) => {
    setPracticedIds((prev) => {
      const next = new Set(prev);
      if (next.has(entryId)) {
        next.delete(entryId);
      } else {
        next.add(entryId);
      }
      savePracticedIds(next);
      return next;
    });
  }, []);

  const handleResetPracticedHistory = useCallback(() => {
    const cleared = clearPracticedIds();
    setPracticedIds(cleared);
    if (retentionFilter === 'UNPRACTICED') {
      setRetentionFilter('ALL');
    }
  }, [retentionFilter]);

  const handleGeneratePdf = useCallback(async () => {
    if (selectedEntries.length === 0 || isBuilding) return;
    setIsBuilding(true);
    setBuildError(null);
    try {
      const yearSummary =
        selectedYears.length === TOPICAL_YEARS.length
          ? '2022–2026'
          : [...selectedYears].sort((a, b) => a - b).join(', ');
      const cdnBaseUrl = localBundle ? undefined : cdnState.baseUrl || undefined;
      const result = await buildTopicalWorksheetPdf({
        subject: activeSubject,
        subjectName: subjectMeta.name,
        selectedEntries,
        chapterLabels: chapterLabelMap,
        includeAnswerKey,
        cdnBaseUrl,
        localPdfBytesMap: localBundle?.pdfBytesMap,
        yearSummary,
      });

      const worksheetTitle = `${activeSubject} ${subjectMeta.name} — Topical Worksheet (${yearSummary})`;
      let viewerId: string | null = null;
      let viewerUrl: string | null = null;
      try {
        const storedWorksheet = await saveTopicalPdfRecord({
          title: worksheetTitle,
          fileName: result.fileName,
          pdfBytes: result.pdfBytes,
          pageCount: result.pageCount,
          totalMarks: result.totalMarks,
          estimatedMinutes: result.estimatedMinutes,
          kind: includeAnswerKey ? 'combined' : 'worksheet',
        });
        viewerId = storedWorksheet.id;
        viewerUrl = createTopicalPdfViewerUrl(storedWorksheet.id);
      } catch {
        // IndexedDB unavailable in restricted mode; inline preview and direct download remain active
      }

      let msViewerId: string | null = null;
      let msViewerUrl: string | null = null;
      let msFileName: string | null = null;
      if (hasMarkSchemeContent(selectedEntries)) {
        try {
          const msResult = await buildTopicalMarkSchemePdf({
            subject: activeSubject,
            subjectName: subjectMeta.name,
            selectedEntries,
            chapterLabels: chapterLabelMap,
            cdnBaseUrl,
            localPdfBytesMap: localBundle?.pdfBytesMap,
            yearSummary,
          });
          const msTitle = `${activeSubject} ${subjectMeta.name} — Mark Scheme (${yearSummary})`;
          const storedMs = await saveTopicalPdfRecord({
            title: msTitle,
            fileName: msResult.fileName,
            pdfBytes: msResult.pdfBytes,
            pageCount: msResult.pageCount,
            totalMarks: msResult.totalMarks,
            estimatedMinutes: msResult.estimatedMinutes,
            kind: 'markscheme',
          });
          msViewerId = storedMs.id;
          msViewerUrl = createTopicalPdfViewerUrl(storedMs.id);
          msFileName = msResult.fileName;
        } catch {
          // Skip standalone mark scheme tab if IndexedDB save fails
        }
      }

      triggerPdfDownload(result.pdfBytes, result.fileName);

      // Zero-sign-up localStorage retention tracking for included questions
      if (result.includedIds.length > 0) {
        const updated = recordPracticedIds(result.includedIds);
        setPracticedIds(updated);
      }

      setLastBuild({
        fileName: result.fileName,
        title: worksheetTitle,
        pdfBytes: result.pdfBytes,
        viewerId,
        viewerUrl,
        msViewerId,
        msViewerUrl,
        msFileName,
        includedCount: result.includedIds.length,
        missingCount: result.missingClipIds.length,
        pageCount: result.pageCount,
        totalMarks: result.totalMarks,
        estimatedMinutes: result.estimatedMinutes,
      });
    } catch (err) {
      setBuildError(
        err instanceof Error ? err.message : 'Failed to compile the worksheet PDF.'
      );
    } finally {
      setIsBuilding(false);
    }
  }, [
    selectedEntries,
    isBuilding,
    selectedYears,
    activeSubject,
    subjectMeta.name,
    chapterLabelMap,
    includeAnswerKey,
    localBundle,
    cdnState.baseUrl,
  ]);

  const hasCustomFilters =
    levelFilter !== 'ALL' ||
    selectedChapterIds.length > 0 ||
    componentFilter !== 'ALL' ||
    selectedYears.length !== TOPICAL_YEARS.length ||
    retentionFilter !== 'ALL';

  const chapterButtonLabel =
    selectedChapterObjects.length === 0
      ? 'All Chapters'
      : selectedChapterObjects.length === 1
        ? `${selectedChapterObjects[0].code} ${selectedChapterObjects[0].title}`
        : `${selectedChapterObjects.length} Chapters`;

  const yearPresetAllSelected = selectedYears.length === TOPICAL_YEARS.length;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* Standalone Top-Level Workspace Chrome */}
      {onSelectSubject && (
        <>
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
            <div className="flex items-baseline gap-2.5 min-w-0">
              <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                {subjectMeta.code} {subjectMeta.name}
              </h1>
              <span className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
                Topicals · {availableCount} {availableCount === 1 ? 'clip' : 'clips'}
              </span>
            </div>
            <span className="text-[12px] text-[#8E8E93] dark:text-[#98989D] whitespace-nowrap">
              Custom A4 Worksheet PDF Builder (2022–2026)
            </span>
          </div>
        </>
      )}

      {/* Hidden Bundle File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.zip,application/json,application/zip"
        onChange={handleBundleFileChange}
        className="sr-only"
        aria-label="Load local topicals bundle file"
      />

      {/* Top Builder Controls Card */}
      <div className="apple-card relative z-50 rounded-[18px] px-4 py-3.5 shrink-0 space-y-3">
        {/* Row 1: Level + Multi-Select Chapters + Years + Retention */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Level Segmented Toggle */}
          <div
            role="group"
            aria-label="Filter by syllabus level"
            className="inline-flex items-center rounded-full bg-black/[0.045] dark:bg-white/[0.08] p-0.5"
          >
            {(['ALL', 'AS', 'A2'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                aria-pressed={levelFilter === lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  levelFilter === lvl
                    ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                {lvl === 'ALL' ? 'All' : lvl}
              </button>
            ))}
          </div>

          {/* Multi-Select Syllabus Chapters Popover */}
          <div ref={chapterPopoverRef} className="relative">
            <button
              type="button"
              aria-expanded={chapterPopoverOpen}
              aria-haspopup="dialog"
              onClick={() => setChapterPopoverOpen((prev) => !prev)}
              className={`inline-flex h-8 max-w-[260px] items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors cursor-pointer ${
                selectedChapterIds.length > 0
                  ? 'border-[#0071E3]/35 bg-[#0071E3]/10 text-[#0071E3] dark:border-[#64D2FF]/35 dark:bg-[#0A84FF]/18 dark:text-[#64D2FF]'
                  : 'border-black/[0.08] dark:border-white/[0.12] bg-black/[0.03] dark:bg-white/[0.07] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.06] dark:hover:bg-white/[0.11]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 opacity-80" />
              <span className="truncate">{chapterButtonLabel}</span>
              <ChevronDown
                className={`h-3 w-3 shrink-0 transition-transform ${
                  chapterPopoverOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {chapterPopoverOpen && (
              <div
                role="dialog"
                aria-label="Select syllabus chapters"
                className="absolute left-0 top-10 z-50 shadow-xl w-[min(92vw,340px)] rounded-[16px] border border-black/[0.1] dark:border-white/[0.14] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-xl p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                    {subjectMeta.code} Chapters ({selectedChapterIds.length} selected)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSelectAllChapters}
                      className="text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={handleClearChapters}
                      className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
                  <input
                    type="text"
                    value={chapterSearch}
                    onChange={(e) => setChapterSearch(e.target.value)}
                    placeholder="Filter chapters..."
                    className="w-full h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-2.5 text-[12px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                  />
                </div>

                <div className="max-h-60 overflow-y-auto divide-y divide-black/[0.04] dark:divide-white/[0.06] pr-0.5">
                  {visiblePopoverChapters.length === 0 ? (
                    <div className="py-5 text-center text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                      No chapters match &ldquo;{chapterSearch}&rdquo;.
                    </div>
                  ) : (
                    visiblePopoverChapters.map((topic) => {
                      const checked = selectedChapterIds.includes(topic.id);
                      return (
                        <label
                          key={topic.id}
                          className="flex items-start gap-2.5 py-2 px-1.5 rounded-lg hover:bg-black/[0.035] dark:hover:bg-white/[0.06] cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChapterId(topic.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                              checked
                                ? 'border-[#0071E3] bg-[#0071E3] dark:border-[#0A84FF] dark:bg-[#0A84FF] text-white'
                                : 'border-black/[0.22] dark:border-white/[0.28] bg-white dark:bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3 stroke-[2.8]" />}
                          </span>
                          <span className="min-w-0 flex-1 text-[12px] leading-snug text-[#1D1D1F] dark:text-[#F5F5F7]">
                            <span className="font-mono text-[11px] font-semibold text-[#6E6E73] dark:text-[#98989D] mr-1.5">
                              {topic.code}
                            </span>
                            {topic.title}
                            <span className="ml-1.5 font-mono text-[10px] text-[#8E8E93]">
                              {topic.level}
                            </span>
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Year Chips (2022–2026) */}
          <div
            role="group"
            aria-label="Filter by exam year"
            className="flex flex-wrap items-center gap-1"
          >
            {TOPICAL_YEARS.map((yr) => {
              const active = selectedYears.includes(yr);
              return (
                <button
                  key={yr}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleYear(yr)}
                  className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                      : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.07] dark:text-[#98989D] dark:hover:text-white'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
            {!yearPresetAllSelected && (
              <button
                type="button"
                onClick={() => setSelectedYears(ALL_YEARS_ARRAY)}
                className="text-[11px] font-semibold text-[#0071E3] dark:text-[#64D2FF] px-1.5 hover:underline cursor-pointer"
              >
                2022–2026
              </button>
            )}
          </div>

          {/* Retention Filter */}
          <div
            role="group"
            aria-label="Filter by practice history"
            className="inline-flex items-center rounded-full bg-black/[0.045] dark:bg-white/[0.08] p-0.5 ml-auto"
          >
            <button
              type="button"
              aria-pressed={retentionFilter === 'ALL'}
              onClick={() => setRetentionFilter('ALL')}
              className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                retentionFilter === 'ALL'
                  ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-sm'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              All
            </button>
            <button
              type="button"
              aria-pressed={retentionFilter === 'UNPRACTICED'}
              onClick={() => setRetentionFilter('UNPRACTICED')}
              className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                retentionFilter === 'UNPRACTICED'
                  ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-sm'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              Unpracticed Only
            </button>
          </div>
        </div>

        {/* Row 2: Paper Components + Load Bundle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-black/[0.05] dark:border-white/[0.07]">
          <div
            role="group"
            aria-label="Filter by paper component"
            className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full"
          >
            <button
              type="button"
              aria-pressed={componentFilter === 'ALL'}
              onClick={() => setComponentFilter('ALL')}
              className={`h-7 px-3 rounded-full text-[11.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                componentFilter === 'ALL'
                  ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                  : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              All Papers
            </button>
            {getSubjectTopicalComponents(activeSubject).map((comp) => {
              const active = componentFilter === comp;
              return (
                <button
                  key={comp}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setComponentFilter(comp)}
                  className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                      : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                  }`}
                >
                  {getComponentDisplayLabel(comp, activeSubject)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
            {hasCustomFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3]/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={bundleLoading}
              className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#0071E3]/30 bg-[#0071E3]/10 hover:bg-[#0071E3]/16 dark:border-[#64D2FF]/30 dark:bg-[#0A84FF]/16 dark:hover:bg-[#0A84FF]/24 px-3 text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] transition-colors cursor-pointer whitespace-nowrap max-w-full disabled:opacity-60"
            >
              {bundleLoading ? (
                <Loader2 className="h-3 w-3 animate-spin shrink-0" />
              ) : (
                <Upload className="h-3 w-3 shrink-0" />
              )}
              <span className="truncate">Load Local Topicals Bundle (.json / .zip)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Worksheet Composer Strip: Range Slider, Presets, Counter Pill, Answer Key Toggle, CTA */}
      <div className="apple-card rounded-[18px] px-4 py-3.5 shrink-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Question Count
            </span>

            {/* Live Counter Pill */}
            <span
              data-testid="worksheet-counter-pill"
              className="inline-flex items-center rounded-full border border-black/[0.08] dark:border-white/[0.12] bg-black/[0.03] dark:bg-white/[0.07] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums"
            >
              {effectiveCount} / {availableCount} {availableCount === 1 ? 'question' : 'questions'} • {worksheetStats.totalMarks} {worksheetStats.totalMarks === 1 ? 'mark' : 'marks'} • ~{worksheetStats.estimatedMinutes} {worksheetStats.estimatedMinutes === 1 ? 'min' : 'mins'}
            </span>

            {practicedInSubjectCount > 0 && (
              <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                <span>{practicedInSubjectCount} practiced</span>
                <button
                  type="button"
                  onClick={handleResetPracticedHistory}
                  className="inline-flex items-center gap-0.5 text-[#C62828] dark:text-[#FF6961] hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Range Slider */}
            <input
              type="range"
              aria-label="Number of questions to include"
              min={availableCount > 0 ? 1 : 0}
              max={availableCount > 0 ? availableCount : 0}
              step={1}
              value={effectiveCount}
              disabled={availableCount === 0}
              onChange={(e) => setRequestedCount(Number(e.target.value))}
              className="w-40 sm:w-52 accent-[#0071E3] dark:accent-[#0A84FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            />

            {/* Quick-Tap Preset Pills */}
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Question count presets">
              {TOPICAL_COUNT_PRESETS.map((preset) => {
                const disabled = availableCount < preset;
                const active = !disabled && effectiveCount === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={disabled}
                    aria-pressed={active}
                    onClick={() => setRequestedCount(preset)}
                    className={`h-7 px-2.5 rounded-full font-mono text-[11.5px] font-semibold transition-colors tabular-nums ${
                      disabled
                        ? 'opacity-45 cursor-not-allowed bg-black/[0.045] dark:bg-white/[0.08] text-[#8E8E93] dark:text-[#A1A1A6]'
                        : active
                          ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] cursor-pointer'
                          : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.15] cursor-pointer'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
              <button
                type="button"
                disabled={availableCount === 0}
                aria-pressed={availableCount > 0 && effectiveCount === availableCount}
                onClick={() => setRequestedCount(availableCount)}
                className={`h-7 px-2.5 rounded-full text-[11.5px] font-semibold transition-colors ${
                  availableCount === 0
                    ? 'opacity-45 cursor-not-allowed bg-black/[0.045] dark:bg-white/[0.08] text-[#8E8E93] dark:text-[#A1A1A6]'
                    : effectiveCount === availableCount
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] cursor-pointer'
                      : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.15] cursor-pointer'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Include Answer Key Toggle */}
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                includeAnswerKey
                  ? 'bg-[#0071E3] dark:bg-[#0A84FF]'
                  : 'bg-black/[0.16] dark:bg-white/[0.22]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform mt-0.5 ${
                  includeAnswerKey ? 'translate-x-4.5' : 'translate-x-0.5'
                }`}
              />
            </span>
            <span className="text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#E5E5EA]">
              Include Answer Key / Mark Scheme Appendix
            </span>
          </label>
        </div>

        {/* Primary Action Column */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {lastBuild && (
            <>
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] dark:border-white/[0.16] bg-white/80 dark:bg-white/[0.08] px-4 text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.14] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview PDF</span>
              </button>
              {lastBuild.viewerUrl && (
                <a
                  href={lastBuild.viewerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#0071E3]/28 bg-[#0071E3]/10 dark:border-[#64D2FF]/28 dark:bg-[#0A84FF]/16 px-3.5 text-[12.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3]/16 dark:hover:bg-[#0A84FF]/24 transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Worksheet Tab</span>
                </a>
              )}
              {lastBuild.msViewerUrl && (
                <a
                  href={lastBuild.msViewerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-600/12 dark:bg-emerald-500/20 px-3.5 text-[12.5px] font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600/20 transition-colors whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Mark Scheme Tab</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => triggerPdfDownload(lastBuild.pdfBytes, lastBuild.fileName)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-emerald-600/12 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-600/25 px-3.5 text-[12.5px] font-semibold hover:bg-emerald-600/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Again</span>
              </button>
            </>
          )}

          <button
            type="button"
            disabled={availableCount === 0 || isBuilding}
            onClick={handleGeneratePdf}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] px-5 text-[13px] font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.28)] transition-all cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {isBuilding ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Compiling PDF...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Generate &amp; Download Worksheet PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Inline Feedback Banners */}
      {bundleError && (
        <div
          role="alert"
          className="shrink-0 rounded-[14px] border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 flex items-center justify-between gap-3 text-[12.5px] text-rose-800 dark:text-rose-200"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileWarning className="h-4 w-4 shrink-0" />
            <span>{bundleError}</span>
          </div>
          <button
            type="button"
            onClick={() => setBundleError(null)}
            aria-label="Dismiss bundle error"
            className="p-1 rounded-full hover:bg-rose-500/15 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {buildError && (
        <div
          role="alert"
          className="shrink-0 rounded-[14px] border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 flex items-center justify-between gap-3 text-[12.5px] text-rose-800 dark:text-rose-200"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileWarning className="h-4 w-4 shrink-0" />
            <span>{buildError}</span>
          </div>
          <button
            type="button"
            onClick={() => setBuildError(null)}
            aria-label="Dismiss build error"
            className="p-1 rounded-full hover:bg-rose-500/15 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {lastBuild && (
        <div className="shrink-0 rounded-[14px] border border-emerald-500/28 bg-emerald-500/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-emerald-900 dark:text-emerald-200">
          <div className="flex items-center gap-2 min-w-0">
            <FileCheck2 className="h-4 w-4 shrink-0" />
            <span className="truncate">
              Compiled <span className="font-mono font-semibold">{lastBuild.fileName}</span> ({lastBuild.pageCount} pages, {lastBuild.totalMarks} marks, ~{lastBuild.estimatedMinutes} mins)
              {lastBuild.missingCount > 0
                ? ` — ${lastBuild.missingCount} clip(s) unavailable in source.`
                : '.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLastBuild(null)}
            aria-label="Dismiss compiled PDF notice"
            className="p-1 rounded-full hover:bg-emerald-500/15 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Manifest Status / Indexed Entries List */}
      <div className="apple-card flex-1 min-h-0 rounded-[20px] overflow-hidden flex flex-col">
        {/* Compact Status Header */}
        <div className="shrink-0 px-4 sm:px-5 py-2.5 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/55 dark:bg-white/[0.03] flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-2 text-[#6E6E73] dark:text-[#98989D] tabular-nums">
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              {subjectIndexedCount} real 2022–2026 {subjectMeta.code} {subjectIndexedCount === 1 ? 'clip' : 'clips'} indexed
            </span>
            {activeSourceLabel && (
              <>
                <span>·</span>
                <span className="font-mono text-[11px] truncate max-w-[280px]">
                  {activeSourceLabel}
                </span>
              </>
            )}
            {localBundle && (
              <button
                type="button"
                onClick={handleRemoveLocalBundle}
                className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer ml-1"
              >
                Unload bundle
              </button>
            )}
          </div>
          <span className="font-mono text-[11px] text-[#8E8E93] dark:text-[#8E8E93] truncate max-w-full">
            {activeFilterSummary}
          </span>
        </div>

        {availableCount === 0 ? (
          <div className="flex-1 min-h-[260px] flex flex-col items-center justify-center p-6 sm:p-10 text-center gap-4 overflow-y-auto">
            <div className="h-12 w-12 rounded-[16px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 border border-[#0071E3]/20 dark:border-[#64D2FF]/25 flex items-center justify-center">
              <FileArchive className="h-6 w-6 text-[#0071E3] dark:text-[#64D2FF]" />
            </div>

            <div className="space-y-1.5 max-w-lg">
              <h2 className="font-display text-[19px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                {activeEntries.length === 0
                  ? '0 real 2022–2026 vector question clips indexed'
                  : 'No indexed questions match these filters'}
              </h2>
              <p className="text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                {activeEntries.length === 0
                  ? cdnLoading
                    ? `Checking ${TOPICALS_CDN_BASE} for a verified Cambridge manifest...`
                    : 'Meridian only compiles real verified Cambridge PDF clips — never synthetic placeholder questions. Load an extracted Colab .zip bundle or .json manifest to build printable A4 worksheets immediately offline.'
                  : 'No real manifest entries matched the active combination below. Adjust your chapters, years, paper component, or retention filter.'}
              </p>
            </div>

            {/* Exact Active Filter Summary Pill */}
            <div
              data-testid="empty-filter-summary"
              className="rounded-xl border border-black/[0.08] dark:border-white/[0.12] bg-black/[0.03] dark:bg-white/[0.06] px-4 py-2 text-[12px] font-mono text-[#1D1D1F] dark:text-[#E5E5EA] max-w-xl"
            >
              {activeFilterSummary}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={bundleLoading}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] px-5 text-[12.5px] font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.28)] transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Load Local Topicals Bundle (.json / .zip)</span>
              </button>

              {hasCustomFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {activeEntries.length === 0 && !cdnLoading && (
              <p className="text-[11.5px] text-[#8E8E93] dark:text-[#8E8E93] max-w-lg">
                {cdnState.message}
              </p>
            )}
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.07]">
            {matchingEntries.map((entry, idx) => {
              const includedInBuild = idx < effectiveCount;
              const isPracticed = practicedIds.has(entry.id);
              const firstChapter = subjectMeta.topics.find((t) =>
                entry.chapterIds.includes(t.id)
              );
              const hasMs = Boolean(entry.msPdfPath || entry.msPdfBase64 || entry.answerKey || entry.markSchemeText);

              return (
                <div
                  key={entry.id}
                  className={`px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors ${
                    includedInBuild
                      ? 'bg-[#0071E3]/[0.03] dark:bg-[#0A84FF]/[0.06]'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="min-w-0 flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                        includedInBuild
                          ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                          : 'bg-black/[0.06] text-[#6E6E73] dark:bg-white/[0.1] dark:text-[#98989D]'
                      }`}
                    >
                      {includedInBuild ? idx + 1 : '–'}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] tabular-nums">
                        <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {entry.paperCode}
                        </span>
                        <span className="text-[#8E8E93]">·</span>
                        <span className="font-medium text-[#1D1D1F] dark:text-[#E5E5EA]">
                          {entry.questionNumber}
                        </span>
                        <span className="text-[#8E8E93]">·</span>
                        <span className="inline-flex items-center rounded-md bg-black/[0.055] dark:bg-white/[0.1] px-1.5 py-0.5 text-[11px] font-semibold text-[#1D1D1F] dark:text-[#E5E5EA]">
                          {getComponentDisplayLabel(entry.component, activeSubject)}
                        </span>
                        <span className="text-[#8E8E93]">·</span>
                        <span className="font-mono text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {entry.marks} {entry.marks === 1 ? 'mark' : 'marks'}
                        </span>
                        {hasMs && (
                          <span className="inline-flex items-center rounded-md bg-emerald-500/12 px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                            MS
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                        {firstChapter ? (
                          <button
                            type="button"
                            onClick={() => onOpenSyllabusTopic(firstChapter.id)}
                            className="text-[#0071E3] dark:text-[#64D2FF] hover:underline font-medium cursor-pointer"
                          >
                            {firstChapter.code} {firstChapter.title}
                          </button>
                        ) : entry.chapterIds.length > 0 ? (
                          <span className="font-mono">{entry.chapterIds.join(', ')}</span>
                        ) : (
                          <span>General {subjectMeta.code}</span>
                        )}
                        {entry.title && (
                          <>
                            <span>·</span>
                            <span className="truncate max-w-md">{entry.title}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-9 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => handleTogglePracticed(entry.id)}
                      aria-pressed={isPracticed}
                      className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isPracticed
                          ? 'bg-emerald-500/14 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                      }`}
                    >
                      {isPracticed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Circle className="h-3.5 w-3.5" />
                      )}
                      <span>{isPracticed ? 'Practiced' : 'Mark Practiced'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* In-Page Canvas PDF Preview Modal (iPad Safari safe — zero raw blob iframe) */}
      {previewOpen && lastBuild && previewPdfFile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Worksheet PDF preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
        >
          <div className="w-full max-w-5xl h-[90dvh] rounded-[20px] border border-black/[0.12] dark:border-white/[0.14] bg-white dark:bg-[#1C1C1E] shadow-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-4 sm:px-5 py-3 border-b border-black/[0.08] dark:border-white/[0.1] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-[13px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                  {lastBuild.fileName}
                </div>
                <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                  {lastBuild.pageCount} pages · {lastBuild.totalMarks} marks · ~{lastBuild.estimatedMinutes} mins
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {lastBuild.viewerUrl && (
                  <a
                    href={lastBuild.viewerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.1] dark:border-white/[0.16] bg-black/[0.04] dark:bg-white/[0.08] px-3 text-[12px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14] whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Tab</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => triggerPdfDownload(lastBuild.pdfBytes, lastBuild.fileName)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] px-3.5 text-[12px] font-semibold text-white cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close PDF preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[#1D1D1F] dark:text-white hover:bg-black/[0.12] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0 flex flex-col">
              <PdfCanvasViewer
                file={previewPdfFile}
                paneLabel="QP"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
