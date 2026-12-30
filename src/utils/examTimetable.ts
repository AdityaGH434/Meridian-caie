import type { SubjectCode } from '../types/caie';

export type TimetableSeries = 'May/June' | 'Oct/Nov' | 'Feb/March';
export type TimetableLevel = 'AS' | 'A2' | 'Full A-Level';
export type AdminZoneId = 1 | 2 | 3 | 4 | 5 | 6;
export type SessionSlot = 'AM' | 'PM';

export interface AdminZoneMeta {
  id: AdminZoneId;
  label: string;
  shortLabel: string;
  region: string;
  standardVariant: 1 | 2 | 3;
  practicalVariant: number;
}

export const ADMIN_ZONES: readonly AdminZoneMeta[] = [
  {
    id: 1,
    label: 'Zone 1 — Americas',
    shortLabel: 'Zone 1',
    region: 'Americas',
    standardVariant: 1,
    practicalVariant: 31,
  },
  {
    id: 2,
    label: 'Zone 2 — Americas & Europe',
    shortLabel: 'Zone 2',
    region: 'Americas & Europe',
    standardVariant: 1,
    practicalVariant: 32,
  },
  {
    id: 3,
    label: 'Zone 3 — Europe, Africa & Middle East',
    shortLabel: 'Zone 3',
    region: 'Europe, Africa & ME',
    standardVariant: 2,
    practicalVariant: 33,
  },
  {
    id: 4,
    label: 'Zone 4 — India / South Asia',
    shortLabel: 'Zone 4',
    region: 'India / South Asia',
    standardVariant: 2,
    practicalVariant: 33,
  },
  {
    id: 5,
    label: 'Zone 5 — Asia-Pacific',
    shortLabel: 'Zone 5',
    region: 'Asia-Pacific',
    standardVariant: 3,
    practicalVariant: 35,
  },
  {
    id: 6,
    label: 'Zone 6 — East Asia & Oceania',
    shortLabel: 'Zone 6',
    region: 'East Asia & Oceania',
    standardVariant: 3,
    practicalVariant: 36,
  },
];

export const SESSION_SLOT_TIMES: Record<SessionSlot, { label: string; time24: string; hour: number }> = {
  AM: { label: 'AM', time24: '09:00', hour: 9 },
  PM: { label: 'PM', time24: '14:00', hour: 14 },
};

export const TIMETABLE_SERIES_OPTIONS: readonly TimetableSeries[] = [
  'May/June',
  'Oct/Nov',
  'Feb/March',
];

export const TIMETABLE_LEVEL_OPTIONS: readonly TimetableLevel[] = [
  'AS',
  'A2',
  'Full A-Level',
];

export interface PaperSlotTemplate {
  monthDay: string; // MM-DD within the series window
  slot: SessionSlot;
}

export interface PaperCatalogEntry {
  id: string;
  subject: SubjectCode;
  subjectName: string;
  componentNumber: string; // '1'..'6'
  title: string;
  level: 'AS' | 'A2';
  crossLevel?: boolean; // e.g., 9709 P4/P5 can be sat in AS or A2
  durationMinutes: number;
  isPractical?: boolean;
  defaultTopicId: string;
  seriesDefaults: Record<TimetableSeries, PaperSlotTemplate>;
}

/**
 * Representative Cambridge International AS & A Level exam timetable windows
 * (standard AM 09:00 / PM 14:00 slots). Students must always verify exact dates
 * against their school's official CAIE Statement of Entry.
 */
export const CAMBRIDGE_PAPER_CATALOG: readonly PaperCatalogEntry[] = [
  // 9701 Chemistry
  {
    id: '9701-1',
    subject: '9701',
    subjectName: 'Chemistry',
    componentNumber: '1',
    title: 'Multiple Choice',
    level: 'AS',
    durationMinutes: 75,
    defaultTopicId: '9701-1',
    seriesDefaults: {
      'Feb/March': { monthDay: '03-04', slot: 'AM' },
      'May/June': { monthDay: '06-03', slot: 'PM' },
      'Oct/Nov': { monthDay: '11-12', slot: 'PM' },
    },
  },
  {
    id: '9701-2',
    subject: '9701',
    subjectName: 'Chemistry',
    componentNumber: '2',
    title: 'AS Level Structured Questions',
    level: 'AS',
    durationMinutes: 75,
    defaultTopicId: '9701-14',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-19', slot: 'AM' },
      'May/June': { monthDay: '05-12', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-20', slot: 'PM' },
    },
  },
  {
    id: '9701-3',
    subject: '9701',
    subjectName: 'Chemistry',
    componentNumber: '3',
    title: 'Advanced Practical Skills',
    level: 'AS',
    durationMinutes: 120,
    isPractical: true,
    defaultTopicId: '9701-3',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-11', slot: 'AM' },
      'May/June': { monthDay: '05-06', slot: 'AM' },
      'Oct/Nov': { monthDay: '10-14', slot: 'AM' },
    },
  },
  {
    id: '9701-4',
    subject: '9701',
    subjectName: 'Chemistry',
    componentNumber: '4',
    title: 'A Level Structured Questions',
    level: 'A2',
    durationMinutes: 120,
    defaultTopicId: '9701-23',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-23', slot: 'AM' },
      'May/June': { monthDay: '05-15', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-22', slot: 'PM' },
    },
  },
  {
    id: '9701-5',
    subject: '9701',
    subjectName: 'Chemistry',
    componentNumber: '5',
    title: 'Planning, Analysis & Evaluation',
    level: 'A2',
    durationMinutes: 75,
    defaultTopicId: '9701-26',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-26', slot: 'AM' },
      'May/June': { monthDay: '05-19', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-28', slot: 'PM' },
    },
  },

  // 9702 Physics
  {
    id: '9702-1',
    subject: '9702',
    subjectName: 'Physics',
    componentNumber: '1',
    title: 'Multiple Choice',
    level: 'AS',
    durationMinutes: 75,
    defaultTopicId: '9702-1',
    seriesDefaults: {
      'Feb/March': { monthDay: '03-03', slot: 'AM' },
      'May/June': { monthDay: '06-02', slot: 'PM' },
      'Oct/Nov': { monthDay: '11-11', slot: 'PM' },
    },
  },
  {
    id: '9702-2',
    subject: '9702',
    subjectName: 'Physics',
    componentNumber: '2',
    title: 'AS Level Structured Questions',
    level: 'AS',
    durationMinutes: 75,
    defaultTopicId: '9702-2',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-18', slot: 'AM' },
      'May/June': { monthDay: '05-14', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-19', slot: 'PM' },
    },
  },
  {
    id: '9702-3',
    subject: '9702',
    subjectName: 'Physics',
    componentNumber: '3',
    title: 'Advanced Practical Skills',
    level: 'AS',
    durationMinutes: 120,
    isPractical: true,
    defaultTopicId: '9702-1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-13', slot: 'AM' },
      'May/June': { monthDay: '05-07', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-15', slot: 'PM' },
    },
  },
  {
    id: '9702-4',
    subject: '9702',
    subjectName: 'Physics',
    componentNumber: '4',
    title: 'A Level Structured Questions',
    level: 'A2',
    durationMinutes: 120,
    defaultTopicId: '9702-12',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-20', slot: 'AM' },
      'May/June': { monthDay: '05-12', slot: 'AM' },
      'Oct/Nov': { monthDay: '10-21', slot: 'AM' },
    },
  },
  {
    id: '9702-5',
    subject: '9702',
    subjectName: 'Physics',
    componentNumber: '5',
    title: 'Planning, Analysis & Evaluation',
    level: 'A2',
    durationMinutes: 75,
    defaultTopicId: '9702-13',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-25', slot: 'AM' },
      'May/June': { monthDay: '05-19', slot: 'AM' },
      'Oct/Nov': { monthDay: '10-27', slot: 'AM' },
    },
  },

  // 9708 Economics
  {
    id: '9708-1',
    subject: '9708',
    subjectName: 'Economics',
    componentNumber: '1',
    title: 'AS Level Multiple Choice',
    level: 'AS',
    durationMinutes: 60,
    defaultTopicId: '9708-1',
    seriesDefaults: {
      'Feb/March': { monthDay: '03-05', slot: 'PM' },
      'May/June': { monthDay: '06-05', slot: 'PM' },
      'Oct/Nov': { monthDay: '11-10', slot: 'PM' },
    },
  },
  {
    id: '9708-2',
    subject: '9708',
    subjectName: 'Economics',
    componentNumber: '2',
    title: 'AS Data Response & Essays',
    level: 'AS',
    durationMinutes: 120,
    defaultTopicId: '9708-2',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-17', slot: 'PM' },
      'May/June': { monthDay: '05-08', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-16', slot: 'PM' },
    },
  },
  {
    id: '9708-3',
    subject: '9708',
    subjectName: 'Economics',
    componentNumber: '3',
    title: 'A Level Multiple Choice',
    level: 'A2',
    durationMinutes: 75,
    defaultTopicId: '9708-7',
    seriesDefaults: {
      'Feb/March': { monthDay: '03-02', slot: 'PM' },
      'May/June': { monthDay: '06-04', slot: 'PM' },
      'Oct/Nov': { monthDay: '11-09', slot: 'PM' },
    },
  },
  {
    id: '9708-4',
    subject: '9708',
    subjectName: 'Economics',
    componentNumber: '4',
    title: 'A Level Data Response & Essays',
    level: 'A2',
    durationMinutes: 120,
    defaultTopicId: '9708-8',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-24', slot: 'PM' },
      'May/June': { monthDay: '05-21', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-29', slot: 'PM' },
    },
  },

  // 9709 Mathematics
  {
    id: '9709-1',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '1',
    title: 'Pure Mathematics 1',
    level: 'AS',
    durationMinutes: 110,
    defaultTopicId: '9709-1.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-12', slot: 'PM' },
      'May/June': { monthDay: '05-04', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-08', slot: 'PM' },
    },
  },
  {
    id: '9709-2',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '2',
    title: 'Pure Mathematics 2 (AS Only)',
    level: 'AS',
    durationMinutes: 75,
    defaultTopicId: '9709-2.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-19', slot: 'PM' },
      'May/June': { monthDay: '05-11', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-15', slot: 'PM' },
    },
  },
  {
    id: '9709-3',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '3',
    title: 'Pure Mathematics 3',
    level: 'A2',
    durationMinutes: 110,
    defaultTopicId: '9709-3.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-23', slot: 'PM' },
      'May/June': { monthDay: '05-18', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-21', slot: 'PM' },
    },
  },
  {
    id: '9709-4',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '4',
    title: 'Mechanics',
    level: 'AS',
    crossLevel: true,
    durationMinutes: 75,
    defaultTopicId: '9709-4.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-16', slot: 'PM' },
      'May/June': { monthDay: '05-11', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-13', slot: 'PM' },
    },
  },
  {
    id: '9709-5',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '5',
    title: 'Probability & Statistics 1',
    level: 'AS',
    crossLevel: true,
    durationMinutes: 75,
    defaultTopicId: '9709-5.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-18', slot: 'PM' },
      'May/June': { monthDay: '05-13', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-15', slot: 'PM' },
    },
  },
  {
    id: '9709-6',
    subject: '9709',
    subjectName: 'Mathematics',
    componentNumber: '6',
    title: 'Probability & Statistics 2',
    level: 'A2',
    durationMinutes: 75,
    defaultTopicId: '9709-6.1',
    seriesDefaults: {
      'Feb/March': { monthDay: '02-26', slot: 'PM' },
      'May/June': { monthDay: '05-20', slot: 'PM' },
      'Oct/Nov': { monthDay: '10-26', slot: 'PM' },
    },
  },
];

export interface TimetableOverride {
  date: string; // YYYY-MM-DD
  slot: SessionSlot;
}

export interface TimetablePrefs {
  series: TimetableSeries;
  level: TimetableLevel;
  zone: AdminZoneId;
  selectedPaperIds: string[];
  overrides: Record<string, TimetableOverride>;
}

export const TIMETABLE_STORAGE_KEY = 'meridian_exam_timetable_v1';

export const DEFAULT_TIMETABLE_PREFS: TimetablePrefs = {
  series: 'May/June',
  level: 'AS',
  zone: 4,
  selectedPaperIds: ['9701-1', '9701-2', '9701-3', '9709-1', '9709-5'],
  overrides: {},
};

export function getPaperVariantCode(
  entry: PaperCatalogEntry,
  series: TimetableSeries,
  zone: AdminZoneId
): string {
  // Feb/March series is India-only (always Variant 2, practical 33)
  if (series === 'Feb/March') {
    if (entry.isPractical) return `${entry.subject}/33`;
    return `${entry.subject}/${entry.componentNumber}2`;
  }
  const zoneMeta = ADMIN_ZONES.find((z) => z.id === zone) ?? ADMIN_ZONES[3];
  if (entry.isPractical) {
    return `${entry.subject}/${zoneMeta.practicalVariant}`;
  }
  return `${entry.subject}/${entry.componentNumber}${zoneMeta.standardVariant}`;
}

/**
 * Picks the next upcoming year for a given exam series so countdowns stay
 * forward-looking relative to `now`.
 */
export function resolveSeriesYear(series: TimetableSeries, now: Date = new Date()): number {
  const year = now.getFullYear();
  const seriesEndMonthDay: Record<TimetableSeries, string> = {
    'Feb/March': '03-10',
    'May/June': '06-15',
    'Oct/Nov': '11-20',
  };
  const endTs = new Date(`${year}-${seriesEndMonthDay[series]}T23:59:59`).getTime();
  return now.getTime() > endTs ? year + 1 : year;
}

export function getDefaultDateAndSlot(
  entry: PaperCatalogEntry,
  series: TimetableSeries,
  now: Date = new Date()
): { date: string; slot: SessionSlot } {
  const year = resolveSeriesYear(series, now);
  const template = entry.seriesDefaults[series];
  return {
    date: `${year}-${template.monthDay}`,
    slot: template.slot,
  };
}

export function isPaperVisibleForLevel(
  entry: PaperCatalogEntry,
  level: TimetableLevel
): boolean {
  if (level === 'Full A-Level') return true;
  if (entry.crossLevel) return true;
  return entry.level === level;
}

export type ClashKind = 'same_slot_clash' | 'same_day_double' | 'back_to_back_day' | null;

export interface ExamTimelineItem {
  entry: PaperCatalogEntry;
  paperCode: string;
  date: string; // YYYY-MM-DD
  slot: SessionSlot;
  startTimeLabel: string; // '09:00' | '14:00'
  timestampMs: number;
  isOverridden: boolean;
  isPast: boolean;
  daysLeft: number;
  hoursLeft: number;
  countdownLabel: string;
  clashKind: ClashKind;
  clashLabel: string | null;
  gapLabel: string | null;
}

function parseLocalExamTimestamp(dateStr: string, slot: SessionSlot): number {
  const parts = dateStr.split('-').map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return Date.now();
  }
  const [year, month, day] = parts;
  const hour = SESSION_SLOT_TIMES[slot].hour;
  return new Date(year, month - 1, day, hour, 0, 0, 0).getTime();
}

function dayDiff(earlierDate: string, laterDate: string): number {
  const [y1, m1, d1] = earlierDate.split('-').map(Number);
  const [y2, m2, d2] = laterDate.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
}

export function formatCountdownLabel(diffMs: number): {
  daysLeft: number;
  hoursLeft: number;
  isPast: boolean;
  label: string;
} {
  if (diffMs <= 0) {
    return { daysLeft: 0, hoursLeft: 0, isPast: true, label: 'Completed' };
  }
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const daysLeft = Math.floor(totalHours / 24);
  const hoursLeft = totalHours % 24;
  if (daysLeft === 0) {
    return { daysLeft: 0, hoursLeft, isPast: false, label: `${hoursLeft}h left` };
  }
  return { daysLeft, hoursLeft, isPast: false, label: `${daysLeft}d ${hoursLeft}h` };
}

export function buildExamTimeline(
  prefs: TimetablePrefs,
  now: Date = new Date()
): ExamTimelineItem[] {
  const selectedSet = new Set(prefs.selectedPaperIds);
  const nowMs = now.getTime();

  const rawItems = CAMBRIDGE_PAPER_CATALOG.filter((entry) => selectedSet.has(entry.id)).map(
    (entry) => {
      const defaults = getDefaultDateAndSlot(entry, prefs.series, now);
      const override = prefs.overrides[entry.id];
      const hasValidOverride = Boolean(
        override && /^\d{4}-\d{2}-\d{2}$/.test(override.date) && (override.slot === 'AM' || override.slot === 'PM')
      );
      const date = hasValidOverride ? override!.date : defaults.date;
      const slot = hasValidOverride ? override!.slot : defaults.slot;
      const timestampMs = parseLocalExamTimestamp(date, slot);
      const countdown = formatCountdownLabel(timestampMs - nowMs);
      return {
        entry,
        paperCode: getPaperVariantCode(entry, prefs.series, prefs.zone),
        date,
        slot,
        startTimeLabel: SESSION_SLOT_TIMES[slot].time24,
        timestampMs,
        isOverridden: hasValidOverride,
        isPast: countdown.isPast,
        daysLeft: countdown.daysLeft,
        hoursLeft: countdown.hoursLeft,
        countdownLabel: countdown.label,
      };
    }
  );

  rawItems.sort((a, b) => a.timestampMs - b.timestampMs || a.paperCode.localeCompare(b.paperCode));

  const slotCounts = new Map<string, number>();
  const dateCounts = new Map<string, number>();
  for (const item of rawItems) {
    const slotKey = `${item.date}|${item.slot}`;
    slotCounts.set(slotKey, (slotCounts.get(slotKey) ?? 0) + 1);
    dateCounts.set(item.date, (dateCounts.get(item.date) ?? 0) + 1);
  }

  return rawItems.map((item, idx) => {
    const slotKey = `${item.date}|${item.slot}`;
    const prev = idx > 0 ? rawItems[idx - 1] : null;
    const next = idx < rawItems.length - 1 ? rawItems[idx + 1] : null;

    let clashKind: ClashKind = null;
    let clashLabel: string | null = null;

    if ((slotCounts.get(slotKey) ?? 0) > 1) {
      clashKind = 'same_slot_clash';
      clashLabel = 'Same-Slot Clash';
    } else if ((dateCounts.get(item.date) ?? 0) > 1) {
      clashKind = 'same_day_double';
      clashLabel = 'AM + PM Same Day';
    } else if (
      (prev && dayDiff(prev.date, item.date) === 1) ||
      (next && dayDiff(item.date, next.date) === 1)
    ) {
      clashKind = 'back_to_back_day';
      clashLabel = 'Back-to-Back Day';
    }

    let gapLabel: string | null = null;
    if (prev) {
      const days = dayDiff(prev.date, item.date);
      if (days === 0) {
        const hoursGap = Math.abs(
          SESSION_SLOT_TIMES[item.slot].hour - SESSION_SLOT_TIMES[prev.slot].hour
        );
        gapLabel = hoursGap === 0 ? 'Simultaneous slot' : `Same day · ${hoursGap}h gap`;
      } else if (days === 1) {
        gapLabel = '1 day after prev';
      } else {
        gapLabel = `${days} days after prev`;
      }
    }

    return {
      ...item,
      clashKind,
      clashLabel,
      gapLabel,
    };
  });
}

export function formatShortExamDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function loadTimetablePrefs(): TimetablePrefs {
  if (typeof window === 'undefined') return DEFAULT_TIMETABLE_PREFS;
  try {
    const raw = window.localStorage.getItem(TIMETABLE_STORAGE_KEY);
    if (!raw) return DEFAULT_TIMETABLE_PREFS;
    const parsed = JSON.parse(raw) as Partial<TimetablePrefs>;
    const validSeries: TimetableSeries = TIMETABLE_SERIES_OPTIONS.includes(
      parsed.series as TimetableSeries
    )
      ? (parsed.series as TimetableSeries)
      : DEFAULT_TIMETABLE_PREFS.series;
    const validLevel: TimetableLevel = TIMETABLE_LEVEL_OPTIONS.includes(
      parsed.level as TimetableLevel
    )
      ? (parsed.level as TimetableLevel)
      : DEFAULT_TIMETABLE_PREFS.level;
    const validZone: AdminZoneId =
      typeof parsed.zone === 'number' && parsed.zone >= 1 && parsed.zone <= 6
        ? (parsed.zone as AdminZoneId)
        : DEFAULT_TIMETABLE_PREFS.zone;
    const validIds = Array.isArray(parsed.selectedPaperIds)
      ? parsed.selectedPaperIds.filter((id) =>
          CAMBRIDGE_PAPER_CATALOG.some((e) => e.id === id)
        )
      : DEFAULT_TIMETABLE_PREFS.selectedPaperIds;
    const overrides: Record<string, TimetableOverride> = {};
    if (parsed.overrides && typeof parsed.overrides === 'object') {
      for (const [key, val] of Object.entries(parsed.overrides)) {
        if (
          val &&
          typeof val === 'object' &&
          typeof (val as TimetableOverride).date === 'string' &&
          /^\d{4}-\d{2}-\d{2}$/.test((val as TimetableOverride).date) &&
          ((val as TimetableOverride).slot === 'AM' || (val as TimetableOverride).slot === 'PM')
        ) {
          overrides[key] = {
            date: (val as TimetableOverride).date,
            slot: (val as TimetableOverride).slot,
          };
        }
      }
    }
    return {
      series: validSeries,
      level: validLevel,
      zone: validZone,
      selectedPaperIds: validIds,
      overrides,
    };
  } catch {
    return DEFAULT_TIMETABLE_PREFS;
  }
}

export function saveTimetablePrefs(prefs: TimetablePrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TIMETABLE_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function getNextPersonalExamSummary(now: Date = new Date()): {
  seriesName: string;
  label: string;
  isPersonalized: boolean;
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(TIMETABLE_STORAGE_KEY);
    if (!raw) return null;
    const prefs = loadTimetablePrefs();
    const timeline = buildExamTimeline(prefs, now);
    const nextUpcoming = timeline.find((item) => !item.isPast);
    if (!nextUpcoming) return null;
    return {
      seriesName: `${prefs.series} Series`,
      label:
        nextUpcoming.daysLeft > 0
          ? `${nextUpcoming.daysLeft}d ${nextUpcoming.hoursLeft}h to ${nextUpcoming.paperCode}`
          : `${nextUpcoming.hoursLeft}h to ${nextUpcoming.paperCode}`,
      isPersonalized: true,
    };
  } catch {
    return null;
  }
}
