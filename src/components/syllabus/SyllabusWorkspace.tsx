import { memo, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, RotateCcw, Search } from 'lucide-react';
import { SUBJECTS, getTopicById } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';
import { SyllabusCardArt } from './SyllabusCardArt';
import { SyllabusTopicPage } from './SyllabusTopicPage';

interface SyllabusWorkspaceProps {
  activeSubject: SubjectCode;
  selectedTopicId: string | null;
  onSelectSubject: (code: SubjectCode) => void;
  onSelectTopic: (topicId: string | null) => void;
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

function buildSubtopicOverview(topic: SyllabusTopic): string {
  const cleaned = topic.keySubtopics
    .map((s) => s.replace(/^\d+(?:\.\d+)*\s*/, '').trim())
    .filter(Boolean);
  return cleaned.length > 0 ? cleaned.join(' · ') : topic.title;
}

export const SyllabusWorkspace = memo(function SyllabusWorkspace({
  activeSubject,
  selectedTopicId,
  onSelectSubject,
  onSelectTopic,
  onOpenDecoderPrefill,
  onLaunchCambrillionPack,
  onOpenTopicalInVault,
}: SyllabusWorkspaceProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [searchQuery, setSearchQuery] = useState('');
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'AS' | 'A2'>('ALL');
  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);

  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setComponentFilter('ALL');
    setLevelFilter('ALL');
  }

  const selectedTopic = useMemo(() => {
    if (!selectedTopicId) return null;
    const found = getTopicById(selectedTopicId);
    return found ?? null;
  }, [selectedTopicId]);

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!selectedTopic) return { prevTopic: null, nextTopic: null };
    const list = SUBJECTS[selectedTopic.subject].topics;
    const idx = list.findIndex((t) => t.id === selectedTopic.id);
    if (idx === -1) return { prevTopic: null, nextTopic: null };
    return {
      prevTopic: idx > 0 ? list[idx - 1] : null,
      nextTopic: idx < list.length - 1 ? list[idx + 1] : null,
    };
  }, [selectedTopic]);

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

  if (selectedTopic) {
    return (
      <SyllabusTopicPage
        topic={selectedTopic}
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        onBack={() => onSelectTopic(null)}
        onSelectTopic={(t) => onSelectTopic(t.id)}
        onSendToDecoder={onOpenDecoderPrefill}
        onLaunchCambrillionPack={onLaunchCambrillionPack}
        onOpenTopicalInVault={onOpenTopicalInVault}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5 pb-12 min-w-0">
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

      {/* Editorial Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="min-w-0 space-y-1">
          <div className="flex items-baseline flex-wrap gap-x-3 gap-y-0.5">
            <h1 className="font-serif text-[36px] sm:text-[44px] font-normal leading-[1.05] tracking-[-0.01em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              {subjectMeta.code} {subjectMeta.name}
            </h1>
            <span className="font-mono text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
              {filteredTopics.length} {filteredTopics.length === 1 ? 'chapter' : 'chapters'}
            </span>
          </div>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D]">
            Revision notes, diagrams, examiner keywords &amp; report traps
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="apple-card rounded-[16px] px-3 py-2.5 shrink-0 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <div className="relative flex-1 min-w-0">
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
          className="flex items-center justify-between gap-2 pt-1.5 border-t border-black/[0.05] dark:border-white/[0.07]"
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
              Open any chapter for the full study page, or jump straight to topical practice
            </span>
          </div>
        </div>
      </div>

      {/* 3-Column Editorial Chapter Gallery */}
      {filteredTopics.length === 0 ? (
        <div className="apple-card rounded-[20px] flex flex-col items-center justify-center p-12 text-center space-y-3">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTopics.map((topic) => {
            const overview = buildSubtopicOverview(topic);
            const hasRichNotes = Boolean(topic.revisionNotes && topic.revisionNotes.length > 0);
            return (
              <article
                key={topic.id}
                className="group rounded-[18px] overflow-hidden bg-white dark:bg-[#161618] border border-black/[0.07] dark:border-white/[0.09] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#0071E3]/40 dark:hover:border-[#0A84FF]/45 hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)] flex flex-col transition-all duration-200 min-w-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="flex-1 flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071E3] cursor-pointer min-w-0"
                >
                  {/* 2-Tier 2.5D Isometric Studio Card Art Header */}
                  <div className="w-full h-36 bg-[#EAECEF] dark:bg-zinc-900/95 border-b border-black/5 dark:border-white/5 overflow-hidden flex items-center justify-center p-4">
                    <SyllabusCardArt topic={topic} />
                  </div>

                  {/* Card Editorial Body */}
                  <div className="flex-1 w-full p-5 pb-4 flex flex-col gap-2 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                          topic.level === 'A2'
                            ? 'text-[#7C3AED] dark:text-[#C4B5FD]'
                            : 'text-[#0066CC] dark:text-[#64D2FF]'
                        }`}
                      >
                        {topic.code} • {topic.level}
                      </span>
                      <span className="font-mono text-[11px] text-[#8E8E93] dark:text-[#98989D] truncate">
                        {topic.paperComponents[0]}
                        {topic.paperComponents.length > 1
                          ? ` +${topic.paperComponents.length - 1}`
                          : ''}
                      </span>
                    </div>

                    <h2 className="font-serif text-[25px] font-normal leading-[1.15] tracking-[-0.005em] text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] transition-colors">
                      <FormattedSciText text={topic.title} />
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] line-clamp-2">
                      <FormattedSciText text={overview} />
                    </p>
                  </div>
                </button>

                {/* Bottom Action Row */}
                <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.07] bg-black/[0.015] dark:bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic.id)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#64D2FF] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#6E6E73] dark:text-[#98989D] shrink-0" />
                    <span>{hasRichNotes ? 'Revision Notes' : 'Study Overview'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenTopicalInVault(topic.id)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:text-[#0055B3] dark:hover:text-[#8EE0FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <span>Practice Topic</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
});
