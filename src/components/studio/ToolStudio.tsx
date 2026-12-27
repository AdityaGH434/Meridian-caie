import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Play,
  X,
  Loader2,
  AlertTriangle,
  Trash2,
  ArrowRight,
  Target,
  TrendingUp,
} from 'lucide-react';
import { PREBUILT_MICRO_TOOLS } from '../../data/tools';
import { SUBJECTS, getTopicById } from '../../data/subjects';
import type { MicroTool, SubjectCode, SyllabusTopic, WeakTopicStat } from '../../types/caie';
import { buildPriorityRevisionList } from '../../utils/caieLogic';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { SyllabusTopicDrawer } from '../syllabus/SyllabusTopicDrawer';
import { QuickDrillModal, type QuickDrillId } from '../games/QuickDrills';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

interface ToolStudioProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  customTools: MicroTool[];
  weakTopics: Record<string, WeakTopicStat>;
  streakDays: number;
  thresholdBestStreak: number;
  initialDrill?: QuickDrillId | null;
  drillRequestId?: number;
  onClearInitialDrill?: () => void;
  onAddCustomTool: (tool: MicroTool) => void;
  onDeleteCustomTool: (id: string) => void;
  onOpenTopicalInVault: (topicId: string) => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onRecordSingleAttempt: (
    topicId: string,
    subject: SubjectCode,
    correct: boolean,
    xpDelta: number
  ) => void;
  onUpdateThresholdBest: (streak: number) => void;
}

type StudioSubjectFilter = 'all' | SubjectCode;
const STUDIO_SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

export function ToolStudio({
  activeSubject,
  isActive = true,
  customTools,
  weakTopics,
  streakDays,
  thresholdBestStreak,
  initialDrill,
  drillRequestId,
  onClearInitialDrill,
  onAddCustomTool,
  onDeleteCustomTool,
  onOpenTopicalInVault,
  onOpenDecoderPrefill,
  onLaunchCambrillionPack,
  onRecordSingleAttempt,
  onUpdateThresholdBest,
}: ToolStudioProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [filterScope, setFilterScope] = useState<StudioSubjectFilter>('all');
  const [selectedSyllabusTopic, setSelectedSyllabusTopic] = useState<SyllabusTopic | null>(null);

  // Tool runner state
  const [runningTool, setRunningTool] = useState<MicroTool | null>(null);
  const [toolInput, setToolInput] = useState('');
  const [toolOutput, setToolOutput] = useState<string | null>(null);
  const [toolError, setToolError] = useState<string | null>(null);
  const [toolLoading, setToolLoading] = useState(false);

  // Create Custom Tool modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [ideaText, setIdeaText] = useState('');
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [activeDrill, setActiveDrill] = useState<QuickDrillId | null>(null);

  useEffect(() => {
    if (initialDrill) {
      setActiveDrill(initialDrill);
      onClearInitialDrill?.();
    }
  }, [initialDrill, drillRequestId, onClearInitialDrill]);

  const allTools = useMemo(
    () => [...customTools, ...PREBUILT_MICRO_TOOLS],
    [customTools]
  );

  const visibleTools = useMemo(
    () =>
      filterScope === 'all'
        ? allTools
        : allTools.filter(
            (t) => t.subject === 'ALL' || t.subject === filterScope
          ),
    [allTools, filterScope]
  );

  const priorityList = useMemo(
    () => buildPriorityRevisionList(weakTopics),
    [weakTopics]
  );

  const visiblePriorityList = useMemo(
    () =>
      filterScope === 'all'
        ? priorityList
        : priorityList.filter((item) => item.subject === filterScope),
    [priorityList, filterScope]
  );

  const masterySummary = useMemo(() => {
    let earned = 0;
    let available = 0;
    for (const s of Object.values(weakTopics)) {
      if (filterScope !== 'all' && s.subject !== filterScope) continue;
      earned += s.marksEarned;
      available += s.marksAvailable;
    }
    const pct = available > 0 ? Math.round((earned / available) * 100) : 0;
    const criticalCount = visiblePriorityList.filter((i) => i.urgency === 'Critical').length;
    return { earned, available, pct, criticalCount };
  }, [weakTopics, visiblePriorityList, filterScope]);

  const openToolRunner = (tool: MicroTool) => {
    setRunningTool(tool);
    setToolInput(tool.samplePrompt);
    setToolOutput(null);
    setToolError(null);
  };

  const executeTool = async () => {
    if (!runningTool) return;
    if (!toolInput.trim()) {
      setToolError('Please enter a prompt or formula before running.');
      return;
    }
    setToolLoading(true);
    setToolError(null);
    setToolOutput(null);

    try {
      const res = await fetch('/api/run-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt: runningTool.systemPrompt,
          userInput: toolInput,
          subjectCode: runningTool.subject,
          toolTitle: runningTool.title,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setToolError(payload?.error || 'Could not run this study tool right now.');
        return;
      }
      setToolOutput(payload.output);
    } catch {
      setToolError('Network error running study tool. Please try again.');
    } finally {
      setToolLoading(false);
    }
  };

  const handleCreateCustomTool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ideaText.trim().length < 6) {
      setCreateError('Describe what your custom tool should help you practice.');
      return;
    }
    setCreateLoading(true);
    setCreateError(null);

    try {
      const res = await fetch('/api/generate-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode: activeSubject,
          toolIdea: ideaText.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setCreateError(
          payload?.error || 'Could not generate your custom tool right now.'
        );
        return;
      }

      const spec = payload.tool;
      const newTool: MicroTool = {
        id: `custom-${Date.now()}`,
        subject: activeSubject,
        title: spec.title,
        category: 'Custom',
        description: spec.description,
        inputPlaceholder: spec.inputPlaceholder,
        samplePrompt: spec.samplePrompt,
        systemPrompt: spec.systemPrompt,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };
      onAddCustomTool(newTool);
      setIdeaText('');
      setCreateOpen(false);
      openToolRunner(newTool);
    } catch {
      setCreateError('Network error creating custom tool. Please try again.');
    } finally {
      setCreateLoading(false);
    }
  };

  // SVG Radial Mastery Ring metrics
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - masterySummary.pct / 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* Compact Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-baseline gap-2.5">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Studio
          </h1>
          <span className="hidden sm:inline text-[13px] text-[#6E6E73] dark:text-[#98989D]">
            AI micro-tools &amp; weak-topic mastery
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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

          <button
            type="button"
            onClick={() => {
              setCreateError(null);
              setCreateOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap shadow-[0_2px_8px_rgba(0,113,227,0.25)]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Tool</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Bento Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Quick Drills + 2x2 Bento Grid of AI Micro-Tools */}
        <div className="lg:col-span-7 min-h-0 lg:overflow-y-auto lg:pr-1 space-y-4">
          {/* Quick Drills Section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                Quick Drills
              </h2>
              <span className="text-[11.5px] text-[#8E8E93] tabular-nums">
                Threshold best: {thresholdBestStreak}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <LiquidGlassCard
                as="button"
                type="button"
                variant="light"
                hoverLift
                onClick={() => setActiveDrill('sniper')}
                className="rounded-[22px] p-4 text-left flex items-center justify-between gap-3 group cursor-pointer"
              >
                <div className="relative z-10 flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 rounded-[13px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 border border-[#0071E3]/15 dark:border-[#64D2FF]/25 text-[#0071E3] dark:text-[#64D2FF] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] inline-flex items-center justify-center shrink-0">
                    <Target className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[15px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                      Keyword Sniper
                    </div>
                    <div className="text-[12px] text-[#6E6E73] dark:text-[#98989D] truncate">
                      Exact mark-scheme phrasing
                    </div>
                  </div>
                </div>
                <ArrowRight className="relative z-10 h-4 w-4 text-[#8E8E93] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] group-hover:translate-x-0.5 shrink-0 transition-all" />
              </LiquidGlassCard>

              <LiquidGlassCard
                as="button"
                type="button"
                variant="light"
                hoverLift
                onClick={() => setActiveDrill('threshold')}
                className="rounded-[22px] p-4 text-left flex items-center justify-between gap-3 group cursor-pointer"
              >
                <div className="relative z-10 flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 rounded-[13px] bg-[#30D158]/14 dark:bg-[#30D158]/20 border border-[#34C759]/20 dark:border-[#30D158]/30 text-[#1D7A36] dark:text-[#4DE074] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.65)] inline-flex items-center justify-center shrink-0">
                    <TrendingUp className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[15px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                      Threshold Guesser
                    </div>
                    <div className="text-[12px] text-[#6E6E73] dark:text-[#98989D] truncate">
                      Higher or lower Grade A %
                    </div>
                  </div>
                </div>
                <ArrowRight className="relative z-10 h-4 w-4 text-[#8E8E93] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] group-hover:translate-x-0.5 shrink-0 transition-all" />
              </LiquidGlassCard>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visibleTools.map((tool) => (
              <LiquidGlassCard
                key={tool.id}
                variant="light"
                hoverLift
                className="rounded-[22px] p-4.5 flex flex-col justify-between gap-3.5 min-h-[188px]"
              >
                <div className="relative z-10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                    <span className="tabular-nums">
                      <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {tool.subject}
                      </span>{' '}
                      · {tool.category}
                    </span>
                    {tool.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomTool(tool.id)}
                        aria-label={`Delete ${tool.title}`}
                        className="p-1 rounded-full text-[#AEAEB2] hover:text-[#FF3B30] hover:bg-[#FF3B30]/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <h2 className="font-display text-[16px] leading-snug font-semibold text-[#1D1D1F] dark:text-white">
                    {tool.title}
                  </h2>
                  <p className="text-[12.5px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                    {tool.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openToolRunner(tool)}
                  className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/65 dark:bg-white/[0.1] border border-white/80 dark:border-white/[0.14] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.85),0_2px_8px_rgba(0,0,0,0.04)] px-4 py-2 text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-[#0071E3] hover:border-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:border-[#0A84FF] transition-all cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  <span>Open Tool</span>
                </button>
              </LiquidGlassCard>
            ))}
          </div>
        </div>

        {/* Right: Visual Syllabus Mastery Progress Card */}
        <LiquidGlassCard
          as="aside"
          variant="light"
          hoverLift={false}
          className="lg:col-span-5 rounded-[22px] p-5 flex flex-col min-h-0"
        >
          {/* Activity-style Mastery Ring Header */}
          <div className="relative z-10 flex items-center gap-4 pb-4 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
            <div className="relative h-20 w-20 shrink-0">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  className="stroke-black/[0.07] dark:stroke-white/[0.12]"
                />
                <motion.circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="stroke-[#0071E3] dark:stroke-[#0A84FF]"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[17px] font-bold tabular-nums text-[#1D1D1F] dark:text-white">
                  {masterySummary.pct}%
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <h2 className="font-display text-[17px] font-bold text-[#1D1D1F] dark:text-white">
                Syllabus Mastery
              </h2>
              <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] mt-0.5 tabular-nums">
                {masterySummary.earned}/{masterySummary.available} marks scored across {visiblePriorityList.length} chapters
              </p>
              <p className="text-[12px] font-medium text-[#FF3B30] dark:text-[#FF453A] mt-1 tabular-nums">
                {masterySummary.criticalCount} critical {masterySummary.criticalCount === 1 ? 'chapter' : 'chapters'} to revise
              </p>
            </div>
          </div>

          {/* Internally Scrollable Priority List with Per-Chapter Circular SVG Mastery Rings */}
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto pt-2.5 divide-y divide-black/[0.05] dark:divide-white/[0.07]">
            {visiblePriorityList.map((item, idx) => {
              const topic = getTopicById(item.topicId);
              const chRadius = 16.5;
              const chCircumference = 2 * Math.PI * chRadius;
              const chOffset = chCircumference * (1 - Math.max(2, item.masteryPct) / 100);
              const ringStroke =
                item.urgency === 'Critical'
                  ? 'stroke-[#FF3B30] dark:stroke-[#FF453A]'
                  : item.urgency === 'Review'
                    ? 'stroke-[#FF9F0A]'
                    : 'stroke-[#34C759] dark:stroke-[#30D158]';
              const labelColor =
                item.urgency === 'Critical'
                  ? 'text-[#C62828] dark:text-[#FF6961]'
                  : item.urgency === 'Review'
                    ? 'text-[#B25E00] dark:text-[#FFD60A]'
                    : 'text-[#1D7A36] dark:text-[#4DE074]';

              return (
                <div key={item.topicId} className="py-2 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => topic && setSelectedSyllabusTopic(topic)}
                    className="min-w-0 flex-1 flex items-center gap-3 text-left group rounded-[12px] p-1.5 -m-1.5 hover:bg-white/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    {/* Apple-style per-chapter animated SVG mastery ring */}
                    <div className="relative h-10 w-10 shrink-0">
                      <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                        <circle
                          cx="20"
                          cy="20"
                          r={chRadius}
                          fill="none"
                          strokeWidth="3"
                          className="stroke-black/[0.08] dark:stroke-white/[0.12]"
                        />
                        <motion.circle
                          cx="20"
                          cy="20"
                          r={chRadius}
                          fill="none"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={chCircumference}
                          initial={{ strokeDashoffset: chCircumference }}
                          animate={{ strokeDashoffset: chOffset }}
                          transition={{
                            duration: 0.65,
                            delay: Math.min(idx * 0.04, 0.35),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={ringStroke}
                        />
                      </svg>
                      <span
                        className={`absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold tabular-nums ${labelColor}`}
                      >
                        {item.masteryPct}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[12.5px]">
                        <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] truncate transition-colors">
                          <span className="font-mono text-[#6E6E73] dark:text-[#98989D] mr-1.5">
                            {item.subject} {topic?.code ?? ''}
                          </span>
                          {topic?.title ?? item.topicId}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[#8E8E93] tabular-nums mt-0.5">
                        <span>{item.marksEarned}/{item.marksAvailable} marks</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${labelColor}`}>{item.urgency}</span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTopicalInVault(item.topicId)}
                    aria-label={`Practice ${topic?.title ?? item.topicId} topicals`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/60 dark:bg-white/[0.08] border border-white/75 dark:border-white/[0.1] text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Authentic Syllabus Chapters Strip for Active Subject */}
          <div className="relative z-10 shrink-0 pt-3 mt-2 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
              <span>{subjectMeta.code} Syllabus Traps</span>
              <span className="font-mono tabular-nums">{subjectMeta.topics.length} chapters</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {subjectMeta.topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedSyllabusTopic(topic)}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/[0.1] hover:bg-[#0071E3]/12 hover:text-[#0071E3] dark:hover:bg-[#0A84FF]/20 dark:hover:text-[#64D2FF] px-2.5 py-1 text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="font-mono font-semibold opacity-75">{topic.code}</span>
                  <span>{topic.title.split('(')[0].split(':')[0].trim()}</span>
                </button>
              ))}
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* Tool Runner Sheet Modal */}
      {runningTool && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 dark:bg-black/70 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={runningTool.title}
        >
          <div className="apple-card w-full max-w-2xl max-h-[88vh] flex flex-col rounded-[24px] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="min-w-0">
                <div className="text-[11.5px] font-mono text-[#6E6E73] dark:text-[#98989D]">
                  {runningTool.subject} · {runningTool.category}
                </div>
                <h3 className="font-display text-[17px] font-bold text-[#1D1D1F] dark:text-white truncate">
                  {runningTool.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRunningTool(null)}
                aria-label="Close tool"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label
                  htmlFor="tool-runner-input"
                  className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
                >
                  Your input
                </label>
                <textarea
                  id="tool-runner-input"
                  rows={3}
                  value={toolInput}
                  onChange={(e) => setToolInput(e.target.value)}
                  placeholder={runningTool.inputPlaceholder}
                  className="w-full rounded-[14px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3.5 text-[13.5px] text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={toolLoading}
                  onClick={executeTool}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-60"
                >
                  {toolLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Running...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Run Widget</span>
                    </>
                  )}
                </button>
              </div>

              {toolError && (
                <div
                  role="alert"
                  className="rounded-[14px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 px-4 py-3 text-[12.5px] text-[#C62828] dark:text-[#FF6961] flex items-start gap-2"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{toolError}</span>
                </div>
              )}

              {toolOutput && (
                <div className="apple-subsurface rounded-[16px] p-4 text-[13.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-pre-wrap">
                  {toolOutput}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Custom Tool Sheet Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 dark:bg-black/70 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Create custom AI study tool"
        >
          <form
            onSubmit={handleCreateCustomTool}
            className="apple-card w-full max-w-lg rounded-[24px] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[19px] font-bold text-[#1D1D1F] dark:text-white">
                Create Custom Tool
              </h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
              Describe a study widget tailored for CAIE {subjectMeta.code} {subjectMeta.name}. It will be generated and saved locally in Studio.
            </p>
            <div>
              <label
                htmlFor="custom-tool-idea"
                className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
              >
                What should this tool do?
              </label>
              <textarea
                id="custom-tool-idea"
                rows={4}
                value={ideaText}
                onChange={(e) => setIdeaText(e.target.value)}
                placeholder="e.g., A rapid-fire grader that checks whether my 9701 enthalpy cycle arrows point in the right direction for Hess's Law."
                className="w-full rounded-[14px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3.5 text-[13.5px] text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
              />
            </div>

            {createError && (
              <div
                role="alert"
                className="rounded-[12px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 px-3.5 py-2.5 text-[12px] text-[#C62828] dark:text-[#FF6961] flex items-start gap-2"
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{createError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createLoading}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-60"
              >
                {createLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <span>Generate &amp; Save</span>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Quick Drill Modal (Keyword Sniper / Threshold Guesser) */}
      {activeDrill && (
        <QuickDrillModal
          drillId={activeDrill}
          activeSubject={activeSubject}
          streakDays={streakDays}
          thresholdBestStreak={thresholdBestStreak}
          onRecordSingleAttempt={onRecordSingleAttempt}
          onUpdateThresholdBest={onUpdateThresholdBest}
          onClose={() => setActiveDrill(null)}
        />
      )}

      <SyllabusTopicDrawer
        topic={selectedSyllabusTopic}
        isActive={isActive}
        onClose={() => setSelectedSyllabusTopic(null)}
        onSendToDecoder={onOpenDecoderPrefill}
        onLaunchCambrillionPack={onLaunchCambrillionPack}
        onFilterTopicals={onOpenTopicalInVault}
      />
    </div>
  );
}
