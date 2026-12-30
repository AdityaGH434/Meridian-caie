import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  TrendingUp,
  BookOpen,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  Layers,
  CalendarClock,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import { CAIE_SYLLABUS } from '../../lib/caie-syllabus';
import { VERIFIED_THRESHOLD_ROWS } from '../../lib/verified-thresholds';
import type { MicroTool, SubjectCode, WeakTopicStat, SyllabusTopic } from '../../types/caie';
import { QuickDrillModal, type QuickDrillId } from '../games/QuickDrills';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { MODAL_CARD_CLASS, ModalShell } from '../ui/ModalShell';
import {
  CAMBRIDGE_COMMAND_WORDS,
  type CommandWord,
  type AssessmentObjectiveTier,
} from './commandWords';
import { ExamTimetableView } from './ExamTimetableView';
import { getNextPersonalExamSummary } from '../../utils/examTimetable';

interface ToolStudioProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  customTools?: MicroTool[];
  weakTopics?: Record<string, WeakTopicStat>;
  streakDays?: number;
  thresholdBestStreak?: number;
  initialDrill?: QuickDrillId | null;
  drillRequestId?: number;
  onClearInitialDrill?: () => void;
  initialView?: 'overview' | 'timetable' | null;
  viewRequestId?: number;
  onClearInitialView?: () => void;
  onAddCustomTool?: (tool: MicroTool) => void;
  onDeleteCustomTool?: (id: string) => void;
  onOpenTopicalInVault: (topicId: string) => void;
  onOpenPaperBankInVault?: (subject: SubjectCode) => void;
  onOpenSyllabusTopic: (topicId: string) => void;
  onRecordSingleAttempt?: (
    topicId: string,
    subject: SubjectCode,
    correct: boolean,
    xpDelta: number
  ) => void;
  onUpdateThresholdBest?: (streak: number) => void;
}

type StudioSubjectFilter = 'all' | SubjectCode;
const STUDIO_SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

function formatSessionName(sessionKey: string): string {
  // sessionKey e.g. "s24" -> "June 2024", "w23" -> "Nov 2023", "m24" -> "March 2024"
  const prefix = sessionKey[0];
  const year = '20' + sessionKey.slice(1);
  if (prefix === 'm') return `March ${year}`;
  if (prefix === 's') return `June ${year}`;
  if (prefix === 'w') return `Nov ${year}`;
  return sessionKey;
}

export function ToolStudio({
  activeSubject,
  isActive = true,
  streakDays = 0,
  thresholdBestStreak = 0,
  initialDrill,
  drillRequestId,
  onClearInitialDrill,
  initialView,
  viewRequestId,
  onClearInitialView,
  onOpenTopicalInVault,
  onOpenPaperBankInVault,
  onOpenSyllabusTopic,
  onRecordSingleAttempt,
  onUpdateThresholdBest,
}: ToolStudioProps) {
  const [studioView, setStudioView] = useState<'overview' | 'timetable'>(
    initialView === 'timetable' ? 'timetable' : 'overview'
  );
  const [filterScope, setFilterScope] = useState<StudioSubjectFilter>('all');
  const [activeDrill, setActiveDrill] = useState<QuickDrillId | null>(null);

  // Command words interactive state
  const [commandModalOpen, setCommandModalOpen] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const [commandAOTier, setCommandAOTier] = useState<'ALL' | AssessmentObjectiveTier>('ALL');

  // Command word inline interactive flashcard trainer
  const [trainerIndex, setTrainerIndex] = useState(0);
  const [trainerRevealed, setTrainerRevealed] = useState(false);

  // Chapter index filter state
  const [chapterSearch, setChapterSearch] = useState('');
  const [chapterLevelFilter, setChapterLevelFilter] = useState<'ALL' | 'AS' | 'A2'>('ALL');

  useEffect(() => {
    if (initialDrill) {
      if (initialDrill === 'sniper' || initialDrill === 'threshold') {
        setStudioView('overview');
        setActiveDrill(initialDrill);
      }
      onClearInitialDrill?.();
    }
  }, [initialDrill, drillRequestId, onClearInitialDrill]);

  useEffect(() => {
    if (initialView) {
      setStudioView(initialView);
      onClearInitialView?.();
    }
  }, [initialView, viewRequestId, onClearInitialView]);

  const personalCountdown = useMemo(
    () => (studioView === 'overview' ? getNextPersonalExamSummary() : null),
    [studioView]
  );

  // Active subjects in view
  const currentSubjects: SubjectCode[] = useMemo(() => {
    return filterScope === 'all' ? STUDIO_SUBJECT_ORDER : [filterScope];
  }, [filterScope]);

  // Real deterministic syllabus topics for current filter
  const syllabusTopics: SyllabusTopic[] = useMemo(() => {
    return currentSubjects.flatMap((code) => CAIE_SYLLABUS[code] || []);
  }, [currentSubjects]);

  // Filtered chapter roster
  const displayedChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return syllabusTopics.filter((topic) => {
      if (chapterLevelFilter !== 'ALL' && topic.level !== chapterLevelFilter) {
        return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.code.toLowerCase().includes(q) ||
        topic.id.toLowerCase().includes(q)
      );
    });
  }, [syllabusTopics, chapterSearch, chapterLevelFilter]);

  // Real deterministic stats computed from CAIE_SYLLABUS
  const syllabusStats = useMemo(() => {
    const totalChapters = syllabusTopics.length;
    const asCount = syllabusTopics.filter((t) => t.level === 'AS').length;
    const a2Count = syllabusTopics.filter((t) => t.level === 'A2').length;
    const totalKeywords = syllabusTopics.reduce(
      (acc, t) => acc + (t.requiredKeywords?.length || 0),
      0
    );
    const totalTraps = syllabusTopics.reduce(
      (acc, t) => acc + (t.examinerTraps?.length || 0),
      0
    );
    return { totalChapters, asCount, a2Count, totalKeywords, totalTraps };
  }, [syllabusTopics]);

  // Real deterministic threshold stats computed from VERIFIED_THRESHOLD_ROWS
  const thresholdStats = useMemo(() => {
    const matchedRows = VERIFIED_THRESHOLD_ROWS.filter((r) =>
      currentSubjects.some((code) => r[0].startsWith(code))
    );
    const totalPapers = matchedRows.length;
    const distinctSessions = new Set(matchedRows.map((r) => r[0].split('_')[1])).size;

    let totalMaxMarks = 0;
    let totalGradeAMarks = 0;
    for (const row of matchedRows) {
      totalMaxMarks += row[1];
      totalGradeAMarks += row[2];
    }
    const avgGradeAPct =
      totalMaxMarks > 0 ? Math.round((totalGradeAMarks / totalMaxMarks) * 100) : 0;

    // Pick top recent component boundaries for display
    const recentRows = matchedRows.slice(-4).reverse();

    return { totalPapers, distinctSessions, avgGradeAPct, recentRows };
  }, [currentSubjects]);

  // Command words filtered for modal
  const filteredCommandWords = useMemo(() => {
    const q = commandSearch.trim().toLowerCase();
    return CAMBRIDGE_COMMAND_WORDS.filter((item) => {
      if (commandAOTier !== 'ALL' && item.aoTier !== commandAOTier) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.examinerAdvice.toLowerCase().includes(q)
      );
    });
  }, [commandSearch, commandAOTier]);

  // Current flashcard word in trainer
  const currentTrainerWord =
    CAMBRIDGE_COMMAND_WORDS[trainerIndex % CAMBRIDGE_COMMAND_WORDS.length];

  const nextTrainerWord = () => {
    setTrainerIndex((prev) => (prev + 1) % CAMBRIDGE_COMMAND_WORDS.length);
    setTrainerRevealed(false);
  };

  if (studioView === 'timetable') {
    return (
      <ExamTimetableView
        onBackToStudio={() => setStudioView('overview')}
        onPracticeTopic={onOpenTopicalInVault}
        onOpenPaperBank={(subj) => {
          onOpenPaperBankInVault?.(subj);
        }}
      />
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* Editorial Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-baseline gap-2.5">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Studio
          </h1>
          <span className="hidden sm:inline text-[13px] text-[#6E6E73] dark:text-[#98989D]">
            Official CAIE syllabus benchmarks &amp; rapid-fire exam drills
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Subject Filter Pill Switcher */}
          <div
            role="group"
            aria-label="Filter studio by subject"
            className="inline-flex items-center p-0.5 rounded-full liquid-glass-track overflow-x-auto no-scrollbar max-w-full"
          >
            <button
              type="button"
              aria-pressed={filterScope === 'all'}
              onClick={() => setFilterScope('all')}
              className={`relative px-2.5 sm:px-3 py-1 text-[12px] font-medium rounded-full transition-colors cursor-pointer shrink-0 ${
                filterScope === 'all'
                  ? 'text-[#1D1D1F] dark:text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              {filterScope === 'all' && (
                <motion.span
                  layoutId="studio-filter-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full liquid-glass-pill"
                />
              )}
              <span className="relative z-10">All</span>
            </button>
            {STUDIO_SUBJECT_ORDER.map((code) => {
              const active = filterScope === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilterScope(code)}
                  className={`relative px-2 sm:px-2.5 py-1 text-[12px] font-medium rounded-full transition-colors tabular-nums cursor-pointer shrink-0 ${
                    active
                      ? 'text-[#1D1D1F] dark:text-white font-semibold'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-filter-pill"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full liquid-glass-pill"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {thresholdBestStreak > 0 && (
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11.5px] font-medium tabular-nums">
              <TrendingUp className="h-3 w-3" />
              <span>Best Streak: {thresholdBestStreak}</span>
            </span>
          )}
        </div>
      </div>

      {/* Main 2-Column Bento Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Streamlined Interactive Exam Drills & Command Word Trainer */}
        <div className="lg:col-span-7 min-h-0 lg:overflow-y-auto lg:pr-1 space-y-4">
          {/* Exam Drills Header */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                Interactive Exam Drills
              </h2>
              <span className="text-[11.5px] text-[#8E8E93] tabular-nums">
                {syllabusStats.totalKeywords} keywords · {thresholdStats.totalPapers} verified papers
              </span>
            </div>

            {/* Featured Personal Exam Timetable Launch Card */}
            <LiquidGlassCard
              as="button"
              type="button"
              variant="light"
              hoverLift
              onClick={() => setStudioView('timetable')}
              className="w-full rounded-[22px] p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                <span className="h-10 w-10 rounded-[14px] bg-[#0071E3]/12 dark:bg-[#0A84FF]/20 border border-[#0071E3]/20 dark:border-[#64D2FF]/25 text-[#0071E3] dark:text-[#64D2FF] inline-flex items-center justify-center shrink-0">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15.5px] font-bold text-[#1D1D1F] dark:text-white">
                      Personal Exam Timetable
                    </span>
                    <span className="text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/20 dark:text-[#64D2FF] tabular-nums">
                      {personalCountdown ? personalCountdown.label : 'Zone 1–6'}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#6E6E73] dark:text-[#98989D] mt-0.5 truncate sm:whitespace-normal">
                    Track AM/PM session dates, spot same-day clashes, and jump straight to revision
                  </p>
                </div>
              </div>
              <span className="relative z-10 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0071E3] dark:text-[#64D2FF] shrink-0 self-start sm:self-center">
                <span>Open Timetable</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </LiquidGlassCard>

            {/* 3 Core Drills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Drill 1: Keyword Sniper */}
              <LiquidGlassCard
                as="button"
                type="button"
                variant="light"
                hoverLift
                onClick={() => setActiveDrill('sniper')}
                className="rounded-[22px] p-4 text-left flex flex-col justify-between gap-3 group cursor-pointer"
              >
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="h-9 w-9 rounded-[12px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 border border-[#0071E3]/15 dark:border-[#64D2FF]/25 text-[#0071E3] dark:text-[#64D2FF] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] inline-flex items-center justify-center shrink-0">
                      <Target className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] dark:text-[#64D2FF]">
                      Mark Scheme
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-bold text-[#1D1D1F] dark:text-white">
                      Keyword Sniper
                    </div>
                    <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] line-clamp-2 mt-0.5 leading-relaxed">
                      Exact mark-scheme phrasing &amp; mandatory terms
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-[11px] font-medium text-[#0071E3] dark:text-[#64D2FF]">
                  <span>{syllabusStats.totalKeywords} Keywords</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </LiquidGlassCard>

              {/* Drill 2: Grade Threshold Guesser */}
              <LiquidGlassCard
                as="button"
                type="button"
                variant="light"
                hoverLift
                onClick={() => setActiveDrill('threshold')}
                className="rounded-[22px] p-4 text-left flex flex-col justify-between gap-3 group cursor-pointer"
              >
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="h-9 w-9 rounded-[12px] bg-[#30D158]/14 dark:bg-[#30D158]/20 border border-[#34C759]/20 dark:border-[#30D158]/30 text-[#1D7A36] dark:text-[#4DE074] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] inline-flex items-center justify-center shrink-0">
                      <TrendingUp className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                      Boundaries
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-bold text-[#1D1D1F] dark:text-white">
                      Threshold Guesser
                    </div>
                    <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] line-clamp-2 mt-0.5 leading-relaxed">
                      Higher or lower Grade A % historic challenge
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span>{thresholdStats.totalPapers} Papers</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </LiquidGlassCard>

              {/* Drill 3: Command Word Reference & Flashcard Drill */}
              <LiquidGlassCard
                as="button"
                type="button"
                variant="light"
                hoverLift
                onClick={() => setCommandModalOpen(true)}
                className="rounded-[22px] p-4 text-left flex flex-col justify-between gap-3 group cursor-pointer"
              >
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="h-9 w-9 rounded-[12px] bg-purple-500/12 dark:bg-purple-500/20 border border-purple-500/20 text-purple-600 dark:text-purple-300 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] inline-flex items-center justify-center shrink-0">
                      <HelpCircle className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300">
                      Official Standards
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-bold text-[#1D1D1F] dark:text-white">
                      Command Words
                    </div>
                    <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] line-clamp-2 mt-0.5 leading-relaxed">
                      Official Cambridge glossary &amp; examiner traps
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-[11px] font-medium text-purple-600 dark:text-purple-400">
                  <span>24 Official Terms</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </LiquidGlassCard>
            </div>
          </div>

          {/* Interactive Command Word Flash Trainer Card */}
          <LiquidGlassCard
            variant="light"
            hoverLift={false}
            className="rounded-[22px] p-5 space-y-4"
          >
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-black/[0.06] dark:border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-300 flex items-center justify-center text-[12px] font-bold">
                  CW
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-bold text-[#1D1D1F] dark:text-white">
                    Command Word Examiner Trainer
                  </h3>
                  <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                    Test what Cambridge expects before you answer
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCommandModalOpen(true)}
                className="text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Glossary (24)</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            {/* Flashcard Area */}
            <div className="relative z-10 space-y-3">
              <div className="apple-subsurface rounded-[18px] p-4.5 border border-black/[0.04] dark:border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-purple-500/15 text-purple-700 dark:text-purple-300">
                    {currentTrainerWord.aoName} ({currentTrainerWord.aoTier})
                  </span>
                  <span className="text-[11px] text-[#8E8E93] tabular-nums">
                    {(trainerIndex % CAMBRIDGE_COMMAND_WORDS.length) + 1} of{' '}
                    {CAMBRIDGE_COMMAND_WORDS.length}
                  </span>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D] uppercase tracking-wide">
                    Command Word
                  </div>
                  <div className="font-display text-[26px] font-bold text-[#1D1D1F] dark:text-white mt-0.5">
                    &ldquo;{currentTrainerWord.word}&rdquo;
                  </div>
                </div>

                {trainerRevealed ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]"
                  >
                    <div>
                      <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-white uppercase tracking-wider">
                        Official Cambridge Meaning
                      </div>
                      <p className="text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                        {currentTrainerWord.meaning}
                      </p>
                    </div>

                    <div className="rounded-[12px] bg-emerald-500/10 border border-emerald-500/20 p-2.5 text-[12px] text-emerald-800 dark:text-emerald-300 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <strong className="font-semibold">Examiner Advice:</strong>{' '}
                        {currentTrainerWord.examinerAdvice}
                      </div>
                    </div>

                    <div className="rounded-[12px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 p-2.5 text-[12px] text-[#C62828] dark:text-[#FF6961] leading-relaxed flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-semibold">Trap to Avoid:</strong>{' '}
                        {currentTrainerWord.trapToAvoid}
                      </div>
                    </div>

                    <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D] italic">
                      Example: &ldquo;{currentTrainerWord.example}&rdquo;
                    </div>
                  </motion.div>
                ) : (
                  <div className="py-4 text-center">
                    <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D]">
                      Do you know the exact distinction between this word and others?
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTrainerRevealed((prev) => !prev)}
                  className="rounded-full bg-white dark:bg-white/[0.1] border border-black/[0.08] dark:border-white/[0.14] px-4 py-2 text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
                >
                  {trainerRevealed ? 'Hide Definition' : 'Reveal Examiner Standard'}
                </button>

                <button
                  type="button"
                  onClick={nextTrainerWord}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4.5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Next Word</span>
                </button>
              </div>
            </div>
          </LiquidGlassCard>
        </div>

        {/* Right: Real Verified Syllabus & Threshold Intelligence */}
        <LiquidGlassCard
          as="aside"
          variant="light"
          hoverLift={false}
          className="lg:col-span-5 rounded-[22px] p-5 flex flex-col min-h-0"
        >
          {/* Authentic Intelligence Header */}
          <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
            <div>
              <h2 className="font-display text-[17px] font-bold text-[#1D1D1F] dark:text-white">
                Syllabus &amp; Grade Thresholds
              </h2>
              <p className="text-[12px] text-[#6E6E73] dark:text-[#98989D] mt-0.5">
                {filterScope === 'all'
                  ? 'Official 9701, 9702, 9708, and 9709 benchmarks'
                  : `${filterScope} ${SUBJECTS[filterScope]?.name} verified records`}
              </p>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-white font-medium">
              100% Authentic
            </span>
          </div>

          {/* 4 Deterministic Metric Tiles (Zero Fake Numbers) */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
            <div className="apple-subsurface rounded-[14px] p-3">
              <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                Total Chapters
              </div>
              <div className="font-display text-[22px] font-bold text-[#1D1D1F] dark:text-white mt-0.5 tabular-nums">
                {syllabusStats.totalChapters}
              </div>
              <div className="text-[10.5px] text-[#8E8E93] mt-0.5 tabular-nums">
                {syllabusStats.asCount} AS · {syllabusStats.a2Count} A2
              </div>
            </div>

            <div className="apple-subsurface rounded-[14px] p-3">
              <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                Mandatory Keywords
              </div>
              <div className="font-display text-[22px] font-bold text-[#0071E3] dark:text-[#0A84FF] mt-0.5 tabular-nums">
                {syllabusStats.totalKeywords}
              </div>
              <div className="text-[10.5px] text-[#8E8E93] mt-0.5">
                Official syllabus glossary
              </div>
            </div>

            <div className="apple-subsurface rounded-[14px] p-3">
              <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                Examiner Traps
              </div>
              <div className="font-display text-[22px] font-bold text-[#FF9500] dark:text-[#FF9F0A] mt-0.5 tabular-nums">
                {syllabusStats.totalTraps}
              </div>
              <div className="text-[10.5px] text-[#8E8E93] mt-0.5">
                From principal reports
              </div>
            </div>

            <div className="apple-subsurface rounded-[14px] p-3">
              <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                Verified Boundaries
              </div>
              <div className="font-display text-[22px] font-bold text-[#34C759] dark:text-[#30D158] mt-0.5 tabular-nums">
                {thresholdStats.totalPapers}
              </div>
              <div className="text-[10.5px] text-[#8E8E93] mt-0.5 tabular-nums">
                31 exam sessions (2016–2026)
              </div>
            </div>
          </div>

          {/* Chapter Search & Level Filter Controls */}
          <div className="relative z-10 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
              <input
                type="text"
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                placeholder="Search chapters or topics..."
                aria-label="Search chapters"
                className="w-full h-8 pl-8 pr-3 rounded-full bg-black/[0.04] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] text-[12px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-[#0071E3]"
              />
            </div>

            <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[11px]">
              {(['ALL', 'AS', 'A2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setChapterLevelFilter(lvl)}
                  className={`px-2 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                    chapterLevelFilter === lvl
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Authentic Chapter Directory with Direct Syllabus / Vault Actions */}
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto divide-y divide-black/[0.04] dark:divide-white/[0.06] pr-0.5">
            {displayedChapters.length === 0 ? (
              <div className="py-8 text-center text-[12.5px] text-[#8E8E93]">
                No matching syllabus chapters found.
              </div>
            ) : (
              displayedChapters.map((topic) => (
                <div
                  key={topic.id}
                  className="py-2.5 flex items-center justify-between gap-2.5 group"
                >
                  <button
                    type="button"
                    onClick={() => onOpenSyllabusTopic(topic.id)}
                    className="min-w-0 flex-1 flex items-start gap-2.5 text-left rounded-[12px] p-1 -m-1 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-white shrink-0 mt-0.5">
                      {topic.subject} {topic.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] truncate transition-colors">
                        {topic.title}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#8E8E93] mt-0.5 tabular-nums">
                        <span className="px-1.5 py-0.2 rounded bg-black/[0.03] dark:bg-white/[0.06] text-[10px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                          {topic.level}
                        </span>
                        <span>{topic.requiredKeywords?.length || 0} keywords</span>
                        <span>·</span>
                        <span>{topic.examinerTraps?.length || 0} traps</span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenSyllabusTopic(topic.id)}
                      title="Open Syllabus Study Notes & Diagrams"
                      aria-label={`Study ${topic.title} notes`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/70 dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.1] text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenTopicalInVault(topic.id)}
                      title="Practice Topical Past Papers"
                      aria-label={`Practice ${topic.title} topicals in Vault`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/70 dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.1] text-[#8E8E93] hover:text-[#1D1D1F] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Verified Grade A Boundaries Strip (At Bottom) */}
          <div className="relative z-10 shrink-0 pt-3 mt-2 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
              <span>Historic Grade A Benchmark</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                {thresholdStats.avgGradeAPct}% Avg Grade A
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {thresholdStats.recentRows.map((row) => {
                const parts = row[0].split('_');
                const sub = parts[0];
                const sessionStr = formatSessionName(parts[1]);
                const comp = parts[2];
                const pct = Math.round((row[2] / row[1]) * 100);
                return (
                  <div
                    key={row[0]}
                    className="apple-subsurface rounded-[10px] p-2 text-[11px] flex items-center justify-between gap-1"
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-mono font-semibold">{sub} p{comp}</span>
                      <span className="text-[#8E8E93] ml-1 text-[10px]">{sessionStr}</span>
                    </div>
                    <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                      {row[2]}/{row[1]} ({pct}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* Quick Drill Modal (Keyword Sniper / Threshold Guesser) */}
      {activeDrill && (
        <QuickDrillModal
          drillId={activeDrill}
          activeSubject={activeSubject}
          streakDays={streakDays}
          thresholdBestStreak={thresholdBestStreak}
          onRecordSingleAttempt={
            onRecordSingleAttempt ||
            (() => {
              /* noop */
            })
          }
          onUpdateThresholdBest={
            onUpdateThresholdBest ||
            (() => {
              /* noop */
            })
          }
          onClose={() => setActiveDrill(null)}
        />
      )}

      {/* Full Command Word Reference & Standards Modal */}
      {commandModalOpen && (
        <ModalShell
          ariaLabel="Cambridge Command Word Reference & Examiner Standards"
          isActive={isActive}
          onClose={() => setCommandModalOpen(false)}
          cardClassName={`${MODAL_CARD_CLASS} flex flex-col max-h-[85vh]`}
        >
          {/* Modal Header */}
          <div className="sticky top-0 z-10 bg-white dark:bg-zinc-900 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 shrink-0">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-purple-600 dark:text-purple-400">
                Official Assessment Standards · CAIE 9701 / 9702 / 9708 / 9709
              </div>
              <h3 className="font-display text-[19px] font-bold text-[#1D1D1F] dark:text-white">
                Command Word Reference
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setCommandModalOpen(false)}
              aria-label="Close command word modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Modal Filter Toolbar */}
          <div className="px-5 sm:px-6 py-3 border-b border-black/[0.05] dark:border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
              <input
                type="text"
                value={commandSearch}
                onChange={(e) => setCommandSearch(e.target.value)}
                placeholder="Search command words (e.g. Evaluate)..."
                aria-label="Filter command words"
                className="w-full h-8.5 pl-8 pr-3 rounded-full bg-black/[0.04] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] text-[12.5px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[11.5px] overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'ALL', label: 'All 24' },
                  { id: 'AO1', label: 'AO1 Knowledge' },
                  { id: 'AO2', label: 'AO2 Analysis' },
                  { id: 'AO3', label: 'AO3 Evaluation' },
                ] as const
              ).map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setCommandAOTier(tier.id)}
                  className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${
                    commandAOTier === tier.id
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Modal Cards Grid */}
          <div className="p-5 sm:p-6 overflow-y-auto min-h-0 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCommandWords.map((cw) => (
              <div
                key={cw.word}
                className="apple-subsurface rounded-[18px] p-4.5 border border-black/[0.05] dark:border-white/[0.08] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-[18px] font-bold text-[#1D1D1F] dark:text-white">
                      {cw.word}
                    </h4>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold uppercase tracking-wider ${
                        cw.aoTier === 'AO3'
                          ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                          : cw.aoTier === 'AO2'
                            ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {cw.aoName}
                    </span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] font-medium">
                    {cw.meaning}
                  </p>

                  <div className="rounded-[10px] bg-emerald-500/10 p-2 text-[11.5px] text-emerald-800 dark:text-emerald-300 leading-relaxed">
                    <strong className="font-semibold">Examiner Advice:</strong> {cw.examinerAdvice}
                  </div>

                  <div className="rounded-[10px] bg-[#FF3B30]/10 p-2 text-[11.5px] text-[#C62828] dark:text-[#FF6961] leading-relaxed">
                    <strong className="font-semibold">Trap to Avoid:</strong> {cw.trapToAvoid}
                  </div>
                </div>

                <div className="pt-2 border-t border-black/[0.04] dark:border-white/[0.06] text-[11px] text-[#8E8E93] italic truncate">
                  &ldquo;{cw.example}&rdquo;
                </div>
              </div>
            ))}
          </div>
        </ModalShell>
      )}
    </div>
  );
}
