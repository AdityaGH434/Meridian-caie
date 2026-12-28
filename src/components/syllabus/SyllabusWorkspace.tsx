import { memo, useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, ChevronDown, RotateCcw, Search } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';
import { SyllabusTopicDrawer } from './SyllabusTopicDrawer';

interface SyllabusWorkspaceProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  onSelectSubject: (code: SubjectCode) => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onOpenTopicalInVault: (topicId: string) => void;
}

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

export const SyllabusWorkspace = memo(function SyllabusWorkspace({
  activeSubject,
  isActive = true,
  onSelectSubject,
  onOpenDecoderPrefill,
  onLaunchCambrillionPack,
  onOpenTopicalInVault,
}: SyllabusWorkspaceProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [searchQuery, setSearchQuery] = useState('');
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'AS' | 'A2'>('ALL');
  const [selectedTopic, setSelectedTopic] = useState<SyllabusTopic | null>(null);
  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);

  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setComponentFilter('ALL');
    setLevelFilter('ALL');
    setSelectedTopic(null);
  }

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectMeta.topics.filter((topic) => {
      if (levelFilter !== 'ALL' && topic.level !== levelFilter) return false;
      if (componentFilter !== 'ALL' && !topic.paperComponents.includes(componentFilter)) {
        return false;
      }
      if (q) {
        const hay = [
          topic.code,
          topic.title,
          topic.level,
          ...topic.paperComponents,
          ...topic.keySubtopics,
          ...topic.requiredKeywords,
          ...topic.examinerTraps,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subjectMeta.topics, levelFilter, componentFilter, searchQuery]);

  const hasActiveFilters =
    componentFilter !== 'ALL' ||
    levelFilter !== 'ALL' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setComponentFilter('ALL');
    setLevelFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* 4-Subject Liquid Glass Floating-Lens Dock */}
      <div className="shrink-0">
        <LiquidGlassSegmentedControl
          role="group"
          ariaLabel="Select CAIE syllabus subject"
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
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 shrink-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {subjectMeta.code} {subjectMeta.name} Syllabus
          </h1>
          <span className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
            {filteredTopics.length} syllabus {filteredTopics.length === 1 ? 'chapter' : 'chapters'}
          </span>
        </div>
        <span className="text-[12px] text-[#6E6E73] dark:text-[#98989D]">
          Revision notes, diagrams, examiner keywords &amp; report traps
        </span>
      </div>

      {/* Filter Bar */}
      <div className="apple-card rounded-[16px] px-3 py-2.5 shrink-0 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <div className="relative flex-1 min-w-[160px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search syllabus chapters"
              placeholder="Search chapter code, sub-topic, keyword, or trap..."
              className="w-full h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-3 text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] transition-shadow"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="relative min-w-0">
              <select
                aria-label="Filter by paper component"
                value={componentFilter}
                onChange={(e) => setComponentFilter(e.target.value)}
                className="appearance-none h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-3 pr-7 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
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

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className="inline-flex h-8 items-center justify-center gap-1 rounded-full px-2.5 text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3]/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Single-line scrollable AS/A2 filter strip */}
        <div
          className="flex items-center justify-between gap-2 pt-1 border-t border-black/[0.05] dark:border-white/[0.07]"
          role="group"
          aria-label="Filter syllabus by level"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
            {(['ALL', 'AS', 'A2'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1 text-[11.5px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                {lvl === 'ALL'
                  ? `All (${subjectMeta.topics.length})`
                  : `${lvl} (${subjectMeta.topics.filter((t) => t.level === lvl).length})`}
              </button>
            ))}
            <span className="text-[11.5px] text-[#8E8E93] pl-2 whitespace-nowrap hidden sm:inline">
              Select a chapter for revision notes &amp; diagrams, or jump to topical practice
            </span>
          </div>
        </div>
      </div>

      {/* Main Chapter Grid Card */}
      <div className="apple-card flex-1 min-h-0 rounded-[20px] overflow-hidden flex flex-col">
        {filteredTopics.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
            <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No syllabus chapters match your filter
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#0077ED] dark:bg-[#0A84FF] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {filteredTopics.map((topic) => (
                <article
                  key={topic.id}
                  className="group rounded-[18px] bg-white/72 dark:bg-white/[0.05] backdrop-blur-md border border-white/75 dark:border-white/[0.1] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.85),0_6px_18px_-8px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-0.5 hover:border-[#0071E3]/45 dark:hover:border-[#0A84FF]/50 hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.4)] flex flex-col justify-between transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className="flex-1 text-left p-5 pb-3.5 space-y-2 rounded-t-[18px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071E3] cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-[#1D1D1F] dark:text-white bg-black/[0.05] dark:bg-white/[0.1] px-2 py-0.5 rounded-full">
                          {topic.code}
                        </span>
                        <span
                          className={`font-semibold px-2 py-0.5 rounded-full ${
                            topic.level === 'A2'
                              ? 'bg-[#BF5AF2]/15 text-[#8944AB] dark:text-[#BF5AF2]'
                              : 'bg-[#0071E3]/12 text-[#0071E3] dark:text-[#0A84FF]'
                          }`}
                        >
                          {topic.level}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[#9A5B00] dark:text-[#FFD60A] font-medium tabular-nums">
                        <AlertTriangle className="h-3 w-3" />
                        {topic.examinerTraps.length}
                      </span>
                    </div>

                    <h2 className="font-display text-[14.5px] font-semibold leading-snug text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#0A84FF] transition-colors">
                      <FormattedSciText text={topic.title} />
                    </h2>

                    <p className="text-[12.5px] leading-relaxed text-[#6E6E73] dark:text-[#98989D] line-clamp-2">
                      <FormattedSciText text={topic.examinerTraps[0]} />
                    </p>
                  </button>

                  <div className="flex items-center justify-between gap-2 px-5 py-3 border-t border-black/[0.05] dark:border-white/[0.07] text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <BookOpen className="h-3 w-3 shrink-0" />
                      <span className="truncate">{topic.paperComponents[0]}</span>
                      {topic.paperComponents.length > 1 && (
                        <span className="shrink-0 font-semibold text-[#1D1D1F]/70 dark:text-[#F5F5F7]/70">
                          +{topic.paperComponents.length - 1}
                        </span>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenTopicalInVault(topic.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 hover:bg-[#0071E3] hover:text-white dark:hover:bg-[#0A84FF] dark:hover:text-white px-2.5 py-1 text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                    >
                      Practice Topic →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <SyllabusTopicDrawer
        topic={selectedTopic}
        isActive={isActive}
        onClose={() => setSelectedTopic(null)}
        onSendToDecoder={onOpenDecoderPrefill}
        onLaunchCambrillionPack={onLaunchCambrillionPack}
        onFilterTopicals={onOpenTopicalInVault}
      />
    </div>
  );
});
