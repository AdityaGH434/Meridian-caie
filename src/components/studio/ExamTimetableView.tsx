import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  ChevronDown,
  Clock,
  FolderOpen,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { SubjectCode } from '../../types/caie';
import {
  ADMIN_ZONES,
  CAMBRIDGE_PAPER_CATALOG,
  DEFAULT_TIMETABLE_PREFS,
  SESSION_SLOT_TIMES,
  TIMETABLE_LEVEL_OPTIONS,
  TIMETABLE_SERIES_OPTIONS,
  buildExamTimeline,
  formatShortExamDate,
  getDefaultDateAndSlot,
  getPaperVariantCode,
  isPaperVisibleForLevel,
  loadTimetablePrefs,
  saveTimetablePrefs,
  type AdminZoneId,
  type SessionSlot,
  type TimetableLevel,
  type TimetablePrefs,
  type TimetableSeries,
} from '../../utils/examTimetable';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';

interface ExamTimetableViewProps {
  onBackToStudio: () => void;
  onPracticeTopic: (topicId: string) => void;
  onOpenPaperBank: (subject: SubjectCode) => void;
}

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SUBJECT_LABELS: Record<SubjectCode, string> = {
  '9701': 'Chemistry',
  '9702': 'Physics',
  '9708': 'Economics',
  '9709': 'Mathematics',
};

const SERIES_ITEMS: ReadonlyArray<SegmentedPillItem<TimetableSeries>> =
  TIMETABLE_SERIES_OPTIONS.map((s) => ({ id: s, label: s }));

const LEVEL_ITEMS: ReadonlyArray<SegmentedPillItem<TimetableLevel>> =
  TIMETABLE_LEVEL_OPTIONS.map((l) => ({ id: l, label: l }));

const SUBJECT_BADGE_CLASSES: Record<SubjectCode, string> = {
  '9701': 'bg-sky-500/12 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  '9702': 'bg-violet-500/12 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
  '9708': 'bg-amber-500/12 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  '9709': 'bg-emerald-500/12 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
};

export function ExamTimetableView({
  onBackToStudio,
  onPracticeTopic,
  onOpenPaperBank,
}: ExamTimetableViewProps) {
  const [prefs, setPrefs] = useState<TimetablePrefs>(() => loadTimetablePrefs());
  const [now, setNow] = useState<Date>(() => new Date());

  // Persist every change immediately to localStorage
  useEffect(() => {
    saveTimetablePrefs(prefs);
  }, [prefs]);

  // Refresh countdown minute-by-minute
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const handleSetSeries = useCallback((series: TimetableSeries) => {
    setPrefs((prev) => ({
      ...prev,
      series,
      // Feb/March is India-only (Zone 4 / Variant 2)
      zone: series === 'Feb/March' ? 4 : prev.zone,
      overrides: {},
    }));
  }, []);

  const handleSetLevel = useCallback((level: TimetableLevel) => {
    setPrefs((prev) => ({ ...prev, level }));
  }, []);

  const handleSetZone = useCallback((zone: AdminZoneId) => {
    setPrefs((prev) => ({ ...prev, zone }));
  }, []);

  const handleTogglePaper = useCallback((paperId: string) => {
    setPrefs((prev) => {
      const exists = prev.selectedPaperIds.includes(paperId);
      const selectedPaperIds = exists
        ? prev.selectedPaperIds.filter((id) => id !== paperId)
        : [...prev.selectedPaperIds, paperId];
      return { ...prev, selectedPaperIds };
    });
  }, []);

  const handleToggleSubjectAll = useCallback((subject: SubjectCode) => {
    setPrefs((prev) => {
      const subjectPaperIds = CAMBRIDGE_PAPER_CATALOG.filter(
        (p) => p.subject === subject && isPaperVisibleForLevel(p, prev.level)
      ).map((p) => p.id);
      const allSelected =
        subjectPaperIds.length > 0 &&
        subjectPaperIds.every((id) => prev.selectedPaperIds.includes(id));
      if (allSelected) {
        const removeSet = new Set(subjectPaperIds);
        return {
          ...prev,
          selectedPaperIds: prev.selectedPaperIds.filter((id) => !removeSet.has(id)),
        };
      }
      const nextSet = new Set(prev.selectedPaperIds);
      for (const id of subjectPaperIds) nextSet.add(id);
      return { ...prev, selectedPaperIds: Array.from(nextSet) };
    });
  }, []);

  const handleUpdatePaperDate = useCallback(
    (paperId: string, nextDate: string) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(nextDate)) return;
      const entry = CAMBRIDGE_PAPER_CATALOG.find((p) => p.id === paperId);
      if (!entry) return;
      setPrefs((prev) => {
        const existing = prev.overrides[paperId];
        const fallback = getDefaultDateAndSlot(entry, prev.series, now);
        return {
          ...prev,
          overrides: {
            ...prev.overrides,
            [paperId]: {
              date: nextDate,
              slot: existing?.slot ?? fallback.slot,
            },
          },
        };
      });
    },
    [now]
  );

  const handleUpdatePaperSlot = useCallback(
    (paperId: string, nextSlot: SessionSlot) => {
      const entry = CAMBRIDGE_PAPER_CATALOG.find((p) => p.id === paperId);
      if (!entry) return;
      setPrefs((prev) => {
        const existing = prev.overrides[paperId];
        const fallback = getDefaultDateAndSlot(entry, prev.series, now);
        return {
          ...prev,
          overrides: {
            ...prev.overrides,
            [paperId]: {
              date: existing?.date ?? fallback.date,
              slot: nextSlot,
            },
          },
        };
      });
    },
    [now]
  );

  const handleResetPaperOverride = useCallback((paperId: string) => {
    setPrefs((prev) => {
      if (!prev.overrides[paperId]) return prev;
      const nextOverrides = { ...prev.overrides };
      delete nextOverrides[paperId];
      return { ...prev, overrides: nextOverrides };
    });
  }, []);

  const handleResetAllOverrides = useCallback(() => {
    setPrefs((prev) => ({ ...prev, overrides: {} }));
  }, []);

  const handleRestoreDefaults = useCallback(() => {
    setPrefs(DEFAULT_TIMETABLE_PREFS);
  }, []);

  const timeline = useMemo(() => buildExamTimeline(prefs, now), [prefs, now]);

  const overrideCount = Object.keys(prefs.overrides).length;
  const nextUpcoming = useMemo(
    () => timeline.find((item) => !item.isPast) ?? null,
    [timeline]
  );

  const clashSummary = useMemo(() => {
    const slotClashes = new Set<string>();
    const sameDayDoubles = new Set<string>();
    for (const item of timeline) {
      if (item.clashKind === 'same_slot_clash') {
        slotClashes.add(`${item.date}|${item.slot}`);
      } else if (item.clashKind === 'same_day_double') {
        sameDayDoubles.add(item.date);
      }
    }
    return {
      slotClashCount: slotClashes.size,
      sameDayDoubleCount: sameDayDoubles.size,
    };
  }, [timeline]);

  const examWindowLabel = useMemo(() => {
    if (timeline.length === 0) return 'No papers selected';
    if (timeline.length === 1) return formatShortExamDate(timeline[0].date);
    const first = timeline[0].date;
    const last = timeline[timeline.length - 1].date;
    const fmtShort = (dStr: string) => {
      const [y, m, d] = dStr.split('-').map(Number);
      return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
      });
    };
    return `${fmtShort(first)} – ${fmtShort(last)}`;
  }, [timeline]);

  const activeZoneMeta =
    ADMIN_ZONES.find((z) => z.id === prefs.zone) ?? ADMIN_ZONES[3];

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackToStudio}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] px-3 text-[12px] font-medium text-[#1D1D1F] dark:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Studio</span>
          </button>
          <h1 className="font-display text-[22px] sm:text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            Exam Timetable
          </h1>
          <span className="hidden sm:inline text-[13px] text-[#6E6E73] dark:text-[#98989D] truncate">
            {prefs.series} · {prefs.level} · {activeZoneMeta.shortLabel}
          </span>
        </div>

        {/* Official Statement of Entry Disclaimer Badge */}
        <div className="inline-flex items-start sm:items-center gap-2 rounded-2xl sm:rounded-full border border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/15 px-3 py-1.5 text-[11.5px] font-medium text-amber-900 dark:text-amber-200 max-w-full shrink-0 leading-snug">
          <ShieldAlert className="h-3.5 w-3.5 mt-0.5 sm:mt-0 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="whitespace-normal">
            Verify exact dates against your school&apos;s official CAIE Statement of Entry
          </span>
        </div>
      </div>

      {/* Controls Bar: Series, Level, Administrative Zone */}
      <LiquidGlassCard
        variant="light"
        hoverLift={false}
        className="rounded-[18px] px-3.5 py-3 shrink-0"
      >
        <div className="relative z-10 flex flex-wrap items-center gap-2.5">
          {/* Exam Series */}
          <LiquidGlassSegmentedControl
            role="group"
            ariaLabel="Select exam series"
            ariaMode="pressed"
            items={SERIES_ITEMS}
            value={prefs.series}
            onChange={handleSetSeries}
            trackClassName="inline-flex items-center p-0.5 rounded-full max-w-full overflow-x-auto no-scrollbar"
            buttonClassName="px-3 py-1 text-[12px] whitespace-nowrap"
          />

          {/* Level */}
          <LiquidGlassSegmentedControl
            role="group"
            ariaLabel="Select qualification level"
            ariaMode="pressed"
            items={LEVEL_ITEMS}
            value={prefs.level}
            onChange={handleSetLevel}
            trackClassName="inline-flex items-center p-0.5 rounded-full max-w-full overflow-x-auto no-scrollbar"
            buttonClassName="px-3 py-1 text-[12px] whitespace-nowrap"
          />

          {/* Administrative Zone Dropdown */}
          <div className="relative w-full sm:w-auto min-w-0 sm:flex-none">
            <select
              aria-label="Select Cambridge administrative zone"
              value={prefs.zone}
              disabled={prefs.series === 'Feb/March'}
              onChange={(e) => handleSetZone(Number(e.target.value) as AdminZoneId)}
              className="appearance-none w-full sm:w-auto h-8.5 rounded-full bg-black/[0.045] dark:bg-white/[0.09] pl-3.5 pr-8 text-[12px] font-medium text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3] disabled:opacity-60 cursor-pointer"
            >
              {ADMIN_ZONES.map((z) => (
                <option key={z.id} value={z.id} className="bg-white dark:bg-[#1C1C1E]">
                  {z.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
          </div>

          {prefs.series === 'Feb/March' && (
            <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
              Variant 2 (India series)
            </span>
          )}

          <div className="flex items-center gap-1.5 ml-auto">
            {overrideCount > 0 && (
              <button
                type="button"
                onClick={handleResetAllOverrides}
                className="inline-flex h-8 items-center gap-1 rounded-full bg-black/[0.045] dark:bg-white/[0.08] hover:bg-black/[0.09] dark:hover:bg-white/[0.14] px-3 text-[11.5px] font-medium text-[#0071E3] dark:text-[#64D2FF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset {overrideCount} {overrideCount === 1 ? 'edit' : 'edits'}</span>
              </button>
            )}
          </div>
        </div>
      </LiquidGlassCard>

      {/* Compact KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 shrink-0">
        <div className="apple-card rounded-[16px] px-4 py-3">
          <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
            Next Exam Countdown
          </div>
          <div className="font-display text-[20px] font-bold text-[#0071E3] dark:text-[#64D2FF] mt-0.5 tabular-nums leading-tight">
            {nextUpcoming ? nextUpcoming.countdownLabel : '—'}
          </div>
          <div className="text-[11px] text-[#8E8E93] mt-0.5 font-mono truncate">
            {nextUpcoming
              ? `${nextUpcoming.paperCode} · ${nextUpcoming.slot} ${nextUpcoming.startTimeLabel}`
              : 'Select papers below'}
          </div>
        </div>

        <div className="apple-card rounded-[16px] px-4 py-3">
          <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
            Selected Papers
          </div>
          <div className="font-display text-[20px] font-bold text-[#1D1D1F] dark:text-white mt-0.5 tabular-nums leading-tight">
            {timeline.length}
          </div>
          <div className="text-[11px] text-[#8E8E93] mt-0.5 tabular-nums">
            {timeline.filter((i) => i.entry.subject === '9701' || i.entry.subject === '9702' || i.entry.subject === '9708' || i.entry.subject === '9709').length > 0
              ? `${new Set(timeline.map((i) => i.entry.subject)).size} subjects tracked`
              : 'None selected'}
          </div>
        </div>

        <div className="apple-card rounded-[16px] px-4 py-3">
          <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
            Schedule Clashes
          </div>
          <div
            className={`font-display text-[20px] font-bold mt-0.5 tabular-nums leading-tight ${
              clashSummary.slotClashCount > 0
                ? 'text-rose-600 dark:text-rose-400'
                : clashSummary.sameDayDoubleCount > 0
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {clashSummary.slotClashCount > 0
              ? `${clashSummary.slotClashCount} clash`
              : clashSummary.sameDayDoubleCount > 0
                ? `${clashSummary.sameDayDoubleCount} same-day`
                : '0 clashes'}
          </div>
          <div className="text-[11px] text-[#8E8E93] mt-0.5">
            {clashSummary.slotClashCount > 0
              ? 'Overlapping AM/PM slot'
              : clashSummary.sameDayDoubleCount > 0
                ? 'AM + PM double sitting'
                : 'Clean spacing across slots'}
          </div>
        </div>

        <div className="apple-card rounded-[16px] px-4 py-3">
          <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
            Exam Window
          </div>
          <div className="font-display text-[17px] sm:text-[18px] font-bold text-[#1D1D1F] dark:text-white mt-0.5 tabular-nums leading-tight truncate">
            {examWindowLabel}
          </div>
          <div className="text-[11px] text-[#8E8E93] mt-0.5">
            AM 09:00 · PM 14:00 local
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace: Paper Picker + Chronological Timeline */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Subject & Paper Checkboxes */}
        <LiquidGlassCard
          variant="light"
          hoverLift={false}
          className="lg:col-span-4 rounded-[20px] p-4 flex flex-col min-h-0"
        >
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
            <div>
              <h2 className="font-display text-[15px] font-bold text-[#1D1D1F] dark:text-white">
                Select Your Papers
              </h2>
              <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                Auto-mapped to {activeZoneMeta.shortLabel} variants
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="text-[11px] font-medium text-[#0071E3] dark:text-[#64D2FF] hover:underline cursor-pointer"
            >
              Reset list
            </button>
          </div>

          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto pt-3 space-y-4 pr-0.5">
            {SUBJECT_ORDER.map((subjectCode) => {
              const papers = CAMBRIDGE_PAPER_CATALOG.filter(
                (p) => p.subject === subjectCode && isPaperVisibleForLevel(p, prefs.level)
              );
              const allChecked =
                papers.length > 0 &&
                papers.every((p) => prefs.selectedPaperIds.includes(p.id));

              return (
                <div key={subjectCode} className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-full ${SUBJECT_BADGE_CLASSES[subjectCode]}`}
                      >
                        {subjectCode}
                      </span>
                      <span className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white">
                        {SUBJECT_LABELS[subjectCode]}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleSubjectAll(subjectCode)}
                      className="text-[11px] font-medium text-[#6E6E73] hover:text-[#0071E3] dark:text-[#98989D] dark:hover:text-[#64D2FF] cursor-pointer"
                    >
                      {allChecked ? 'Clear' : 'Select all'}
                    </button>
                  </div>

                  <div className="space-y-1">
                    {papers.map((paper) => {
                      const checked = prefs.selectedPaperIds.includes(paper.id);
                      const variantCode = getPaperVariantCode(
                        paper,
                        prefs.series,
                        prefs.zone
                      );
                      return (
                        <button
                          key={paper.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => handleTogglePaper(paper.id)}
                          className={`w-full rounded-[12px] px-2.5 py-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer border ${
                            checked
                              ? 'bg-[#0071E3]/8 border-[#0071E3]/25 dark:bg-[#0A84FF]/15 dark:border-[#64D2FF]/30'
                              : 'bg-black/[0.02] border-transparent hover:bg-black/[0.05] dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                          }`}
                        >
                          <span
                            className={`h-4.5 w-4.5 rounded-[6px] shrink-0 flex items-center justify-center border transition-colors ${
                              checked
                                ? 'bg-[#0071E3] border-[#0071E3] text-white dark:bg-[#0A84FF] dark:border-[#0A84FF]'
                                : 'border-black/20 dark:border-white/25 bg-white dark:bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[12px] font-semibold text-[#1D1D1F] dark:text-white">
                                {variantCode}
                              </span>
                              <span className="text-[10.5px] font-medium text-[#8E8E93] tabular-nums">
                                {paper.durationMinutes}m
                              </span>
                            </div>
                            <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] truncate">
                              {paper.title}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </LiquidGlassCard>

        {/* Right: Chronological Exam Timeline */}
        <LiquidGlassCard
          variant="light"
          hoverLift={false}
          className="lg:col-span-8 rounded-[20px] p-4 sm:p-5 flex flex-col min-h-0"
        >
          <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <CalendarClock className="h-4.5 w-4.5 text-[#0071E3] dark:text-[#64D2FF] shrink-0" />
              <h2 className="font-display text-[16px] font-bold text-[#1D1D1F] dark:text-white truncate">
                Chronological Exam Timeline
              </h2>
            </div>
            <span className="text-[11.5px] text-[#8E8E93] tabular-nums shrink-0">
              Auto-saved locally
            </span>
          </div>

          {timeline.length === 0 ? (
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-12 px-4 text-center space-y-3">
              <div className="h-12 w-12 rounded-[16px] bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-[#6E6E73] dark:text-[#98989D]">
                <CalendarClock className="h-5 w-5" />
              </div>
              <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-white">
                No papers added yet
              </div>
              <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] max-w-sm">
                Check off your registered papers on the left to generate a live countdown and clash checker.
              </p>
            </div>
          ) : (
            <div className="relative z-10 flex-1 min-h-0 overflow-y-auto pt-3 space-y-3 pr-0.5">
              {timeline.map((item) => {
                const isNext = nextUpcoming?.entry.id === item.entry.id;
                const clashBadgeClass =
                  item.clashKind === 'same_slot_clash'
                    ? 'bg-rose-500/12 border-rose-500/30 text-rose-700 dark:bg-rose-500/20 dark:border-rose-400/35 dark:text-rose-300'
                    : item.clashKind === 'same_day_double'
                      ? 'bg-amber-500/12 border-amber-500/30 text-amber-800 dark:bg-amber-500/20 dark:border-amber-400/35 dark:text-amber-200'
                      : 'bg-sky-500/10 border-sky-500/25 text-sky-700 dark:bg-sky-500/18 dark:border-sky-400/30 dark:text-sky-300';

                return (
                  <div
                    key={item.entry.id}
                    className={`rounded-[16px] border p-3.5 sm:p-4 transition-colors space-y-3 ${
                      item.clashKind === 'same_slot_clash'
                        ? 'bg-rose-500/[0.04] border-rose-500/25 dark:bg-rose-500/[0.07] dark:border-rose-400/30'
                        : isNext
                          ? 'bg-[#0071E3]/[0.045] border-[#0071E3]/25 dark:bg-[#0A84FF]/[0.08] dark:border-[#64D2FF]/30'
                          : 'apple-subsurface border-black/[0.06] dark:border-white/[0.08]'
                    }`}
                  >
                    {/* Top Row: Paper identity + Countdown + Clash badge */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full ${SUBJECT_BADGE_CLASSES[item.entry.subject]}`}
                          >
                            {item.paperCode}
                          </span>
                          <span className="text-[13.5px] font-semibold text-[#1D1D1F] dark:text-white">
                            {item.entry.subjectName} — {item.entry.title}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                          <span>{formatShortExamDate(item.date)}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>
                              {item.slot} ({item.startTimeLabel})
                            </span>
                          </span>
                          <span>·</span>
                          <span>{item.entry.durationMinutes} min</span>
                          {item.gapLabel && (
                            <>
                              <span>·</span>
                              <span className="text-[#8E8E93]">{item.gapLabel}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {item.clashLabel && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${clashBadgeClass}`}
                          >
                            <AlertTriangle className="h-3 w-3 shrink-0" />
                            <span>{item.clashLabel}</span>
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11.5px] font-bold tabular-nums whitespace-nowrap ${
                            item.isPast
                              ? 'bg-black/[0.06] text-[#6E6E73] dark:bg-white/[0.1] dark:text-[#98989D]'
                              : isNext
                                ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                                : 'bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.1] dark:text-white'
                          }`}
                        >
                          {item.countdownLabel}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Row: Inline Date & AM/PM Session Editors + Quick Handoffs */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08]">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="date"
                          aria-label={`Exam date for ${item.paperCode}`}
                          value={item.date}
                          onChange={(e) =>
                            handleUpdatePaperDate(item.entry.id, e.target.value)
                          }
                          className="h-7.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.1] dark:border-white/[0.15] px-2.5 text-[11.5px] font-mono font-medium text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3] tabular-nums cursor-pointer"
                        />

                        <div
                          role="group"
                          aria-label={`Session slot for ${item.paperCode}`}
                          className="inline-flex items-center rounded-full bg-black/[0.05] dark:bg-white/[0.08] p-0.5"
                        >
                          {(['AM', 'PM'] as const).map((slotOption) => {
                            const active = item.slot === slotOption;
                            return (
                              <button
                                key={slotOption}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  handleUpdatePaperSlot(item.entry.id, slotOption)
                                }
                                title={`${slotOption} (${SESSION_SLOT_TIMES[slotOption].time24})`}
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-xs'
                                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                                }`}
                              >
                                {slotOption}
                              </button>
                            );
                          })}
                        </div>

                        {item.isOverridden && (
                          <button
                            type="button"
                            onClick={() => handleResetPaperOverride(item.entry.id)}
                            title="Revert to default series date & session"
                            className="inline-flex h-7 items-center gap-1 rounded-full px-2 text-[11px] font-medium text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3]/10 transition-colors cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>Default</span>
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPracticeTopic(item.entry.defaultTopicId)}
                          className="inline-flex h-7.5 items-center gap-1 rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:text-white px-3 text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Practice Topic</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPaperBank(item.entry.subject)}
                          className="inline-flex h-7.5 items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.09] hover:bg-black/[0.1] dark:hover:bg-white/[0.16] px-3 text-[11.5px] font-medium text-[#1D1D1F] dark:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <FolderOpen className="h-3 w-3" />
                          <span>Open Paper Bank</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </LiquidGlassCard>
      </div>
    </div>
  );
}
