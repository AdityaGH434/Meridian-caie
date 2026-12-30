import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Diamond,
  FileText,
  KeyRound,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type {
  ChemistryDiagramId,
  EconomicsDiagramId,
  MathsDiagramId,
  PhysicsDiagramId,
  SubjectCode,
  SyllabusTopic,
} from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { RichMathText } from '../ui/RichMathText';
import { ChemistryDiagram } from './ChemistryDiagrams';
import { EconomicsDiagram } from './EconomicsDiagrams';
import { MathsDiagram } from './MathsDiagrams';
import { PhysicsDiagram } from './PhysicsDiagrams';

function renderHighlightedDefinition(text: string, keywords: string[]) {
  const cleanKeywords = [...new Set(keywords.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (cleanKeywords.length === 0) {
    return <RichMathText text={text} />;
  }
  const escaped = cleanKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const lowerSet = new Set(cleanKeywords.map((k) => k.toLowerCase()));
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) =>
        lowerSet.has(part.toLowerCase()) ? (
          <mark
            key={idx}
            className="rounded-[4px] bg-[#0071E3]/12 dark:bg-[#0A84FF]/22 px-1 py-px font-semibold text-[#0058B0] dark:text-[#7DC4FF]"
          >
            <RichMathText text={part} />
          </mark>
        ) : (
          <RichMathText key={idx} text={part} />
        )
      )}
    </>
  );
}

interface SyllabusTopicPageProps {
  topic: SyllabusTopic;
  prevTopic: SyllabusTopic | null;
  nextTopic: SyllabusTopic | null;
  onBack: () => void;
  onSelectTopic: (topic: SyllabusTopic) => void;
  onSendToDecoder: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onOpenTopicals: (topicId: string) => void;
}

export function SyllabusTopicPage({
  topic,
  prevTopic,
  nextTopic,
  onBack,
  onSelectTopic,
  onLaunchCambrillionPack,
  onOpenTopicals,
}: SyllabusTopicPageProps) {
  const subjectMeta = SUBJECTS[topic.subject];
  const hasRevisionNotes = Boolean(topic.revisionNotes && topic.revisionNotes.length > 0);
  const [openCodes, setOpenCodes] = useState<string[]>(() =>
    topic.revisionNotes?.map((n) => n.code) ?? []
  );
  const [activeCode, setActiveCode] = useState<string | null>(
    () => topic.revisionNotes?.[0]?.code ?? null
  );

  useEffect(() => {
    if (topic.revisionNotes && topic.revisionNotes.length > 0) {
      setOpenCodes(topic.revisionNotes.map((n) => n.code));
      setActiveCode(topic.revisionNotes[0].code);
    } else {
      setOpenCodes([]);
      setActiveCode(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [topic.id]);

  useEffect(() => {
    if (!topic.revisionNotes || topic.revisionNotes.length === 0) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = topic.revisionNotes
      .map((note) => document.getElementById(`subtopic-${note.code}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const code = visible[0].target.id.replace(/^subtopic-/, '');
          if (code) setActiveCode(code);
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [topic.id, topic.revisionNotes]);

  const toggleSubtopic = (code: string) => {
    setOpenCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const allExpanded =
    hasRevisionNotes &&
    topic.revisionNotes!.every((note) => openCodes.includes(note.code));

  const handleToggleAll = () => {
    if (!topic.revisionNotes) return;
    setOpenCodes(allExpanded ? [] : topic.revisionNotes.map((n) => n.code));
  };

  const handleJumpToNote = (code: string) => {
    const wasOpen = openCodes.includes(code);
    setActiveCode(code);
    if (!wasOpen) {
      setOpenCodes((prev) => (prev.includes(code) ? prev : [...prev, code]));
    }
    const scrollToEl = () => {
      const el = document.getElementById(`subtopic-${code}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (!wasOpen) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToEl));
    } else {
      requestAnimationFrame(scrollToEl);
    }
  };



  return (
    <div className="max-w-6xl mx-auto w-full px-1 sm:px-2 pb-16 space-y-6 font-[family-name:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text',system-ui,sans-serif]">
      {/* Top navigation strip: Breadcrumb + Back + Prev/Next */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-black/[0.07] dark:border-white/[0.09] pb-4">
        <div className="min-w-0 space-y-1.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#6E6E73] dark:text-[#98989D]"
          >
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors cursor-pointer"
            >
              Syllabus
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors cursor-pointer"
            >
              {topic.subject} {subjectMeta.name}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate max-w-[260px] sm:max-w-md">
              {topic.code}. {topic.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Syllabus</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            disabled={!prevTopic}
            onClick={() => prevTopic && onSelectTopic(prevTopic)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.1] dark:border-white/[0.12] bg-white/80 dark:bg-zinc-900/80 px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={!nextTopic}
            onClick={() => nextTopic && onSelectTopic(nextTopic)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.1] dark:border-white/[0.12] bg-white/80 dark:bg-zinc-900/80 px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Next Topic</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Topic Masthead */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
          <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Chapter {topic.code}
          </span>
          <span aria-hidden="true">·</span>
          <span
            className={
              topic.level === 'A2'
                ? 'font-semibold text-[#8944AB] dark:text-[#D8B4FE]'
                : 'font-semibold text-[#0071E3] dark:text-[#64D2FF]'
            }
          >
            {topic.level} Level
          </span>
          <span aria-hidden="true">·</span>
          <span>{topic.examWeight} exam yield</span>
          <span aria-hidden="true">·</span>
          <span>{topic.paperComponents.join(', ')}</span>
        </div>

        <h1 className="font-['Instrument_Serif',Georgia,serif] text-[36px] sm:text-[46px] leading-[1.08] font-normal tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
          <RichMathText text={topic.title} />
        </h1>
      </header>

      {/* Main 2-column layout: Study column + Right Sticky Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
        {/* Main Column (first on mobile) */}
        <div className="min-w-0 space-y-6">
          {topic.revisionNotes && topic.revisionNotes.length > 0 ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  <FileText className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                  <span>Revision Notes ({topic.revisionNotes.length} sub-topics)</span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="text-[12.5px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline cursor-pointer whitespace-nowrap"
                >
                  {allExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              </div>

              <div className="space-y-4">
                {topic.revisionNotes.map((note) => {
                  const isExpanded = openCodes.includes(note.code);
                  return (
                    <article
                      key={note.code}
                      id={`subtopic-${note.code}`}
                      className="scroll-mt-24 rounded-[18px] border border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-zinc-900/75 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleSubtopic(note.code)}
                        aria-expanded={isExpanded}
                        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 flex items-baseline gap-3">
                          <span className="font-mono text-[12px] font-semibold text-[#0071E3] dark:text-[#0A84FF] shrink-0 tabular-nums">
                            {note.code}
                          </span>
                          <h2 className="font-[family-name:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text',system-ui,sans-serif] text-[19px] sm:text-[21px] font-semibold leading-snug tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                            <RichMathText text={note.title} />
                          </h2>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#6E6E73] dark:text-[#98989D] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-6 pt-3 space-y-5 border-t border-black/[0.06] dark:border-white/[0.08]">
                          {note.intuition && (
                            <div className="rounded-[12px] border-l-[3px] border-[#0071E3] dark:border-[#0A84FF] bg-[#0071E3]/[0.045] dark:bg-[#0A84FF]/[0.09] px-4 py-3 space-y-1">
                              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#0058B0] dark:text-[#7DC4FF]">
                                Core Intuition &amp; Why It Works
                              </span>
                              <p className="text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                <RichMathText text={note.intuition} />
                              </p>
                            </div>
                          )}

                          {note.summary && (
                            <p className="text-[14.5px] leading-relaxed text-[#3A3A3C] dark:text-[#D1D1D6]">
                              <RichMathText text={note.summary} />
                            </p>
                          )}

                          {note.definitions && note.definitions.length > 0 && (
                            <div className="space-y-2.5">
                              <h3 className="font-[family-name:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text',system-ui,sans-serif] text-[12px] font-semibold tracking-tight text-[#6E6E73] dark:text-[#98989D]">
                                Mark-Scheme Definitions
                              </h3>
                              <div className="space-y-2.5">
                                {note.definitions.map((def, idx) => (
                                  <div
                                    key={`${note.code}-def-${idx}`}
                                    className="rounded-[12px] border border-[#0071E3]/20 dark:border-[#0A84FF]/25 bg-[#0071E3]/[0.045] dark:bg-[#0A84FF]/[0.08] p-4 space-y-1.5"
                                  >
                                    <p className="text-[13px] font-semibold text-[#0058B0] dark:text-[#7DC4FF]">
                                      <RichMathText text={def.term} />
                                    </p>
                                    <p className="text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                      {renderHighlightedDefinition(def.text, def.keywords)}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {note.equations && note.equations.length > 0 && (
                            <div className="space-y-2.5">
                              <h3 className="font-[family-name:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text',system-ui,sans-serif] text-[12px] font-semibold tracking-tight text-[#6E6E73] dark:text-[#98989D]">
                                Key Equations &amp; Units
                              </h3>
                              <div className="grid grid-cols-1 gap-2.5">
                                {note.equations.map((eq, idx) => (
                                  <div
                                    key={`${note.code}-eq-${idx}`}
                                    className="rounded-[12px] border border-black/[0.07] dark:border-white/[0.09] bg-[#FAFAFC] dark:bg-zinc-950/70 px-4 py-3 flex flex-col gap-2 min-w-0"
                                  >
                                    <div className="min-w-0 space-y-1">
                                      <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] block">
                                        <RichMathText text={eq.label} />
                                      </span>
                                      <div className="font-mono text-[13.5px] font-semibold text-[#1D1D1F] dark:text-white break-words">
                                        <RichMathText text={eq.expr} isEquationBlock />
                                      </div>
                                    </div>
                                    {eq.example && (
                                      <div className="rounded-[8px] border-l-2 border-[#248A3D] dark:border-[#30D158] bg-[#30D158]/[0.06] dark:bg-[#30D158]/[0.09] px-3 py-1.5 text-[12.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                        <span className="font-semibold text-[#1D6F31] dark:text-[#6EE78E] mr-1.5">
                                          Plug-In Example:
                                        </span>
                                        <RichMathText text={eq.example} />
                                      </div>
                                    )}
                                    {eq.note && (
                                      <p className="text-[12px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] break-words">
                                        <RichMathText text={eq.note} />
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {note.table && (
                            <div className="space-y-2">
                              {note.table.caption && (
                                <p className="text-[12px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                                  <RichMathText text={note.table.caption} />
                                </p>
                              )}
                              <div className="overflow-x-auto rounded-[12px] border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-zinc-950/80">
                                <table className="w-full text-left border-collapse text-[13px]">
                                  <thead>
                                    <tr className="bg-black/[0.03] dark:bg-white/[0.05] border-b border-black/[0.08] dark:border-white/[0.1]">
                                      {note.table.headers.map((h, hIdx) => (
                                        <th
                                          key={`${note.code}-hdr-${hIdx}-${h}`}
                                          className="px-3.5 py-2.5 font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap"
                                        >
                                          <RichMathText text={h} />
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                                    {note.table.rows.map((row, rIdx) => (
                                      <tr key={`${note.code}-row-${rIdx}`} className="align-top">
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={`${note.code}-cell-${rIdx}-${cIdx}`}
                                            className={`px-3.5 py-2.5 leading-relaxed ${
                                              cIdx === 0
                                                ? 'font-medium text-[#1D1D1F] dark:text-[#F5F5F7]'
                                                : 'text-[#3A3A3C] dark:text-[#D1D1D6]'
                                            }`}
                                          >
                                            <RichMathText text={cell} />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {note.mechanism && note.mechanism.steps.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="font-[family-name:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text',system-ui,sans-serif] text-[12px] font-semibold tracking-tight text-[#7E22CE] dark:text-[#D8B4FE]">
                                  Mechanism · <RichMathText text={note.mechanism.name} />
                                </h3>
                                <span className="text-[12px] font-mono text-[#6E6E73] dark:text-[#A1A1A6]">
                                  <RichMathText text={note.mechanism.reagents} />
                                </span>
                              </div>
                              <div className="space-y-2">
                                {note.mechanism.steps.map((step, idx) => (
                                  <div
                                    key={`${note.code}-mech-${idx}`}
                                    className="rounded-[12px] border border-[#BF5AF2]/25 dark:border-[#BF5AF2]/30 bg-[#BF5AF2]/[0.05] dark:bg-[#BF5AF2]/[0.09] p-3.5 space-y-1"
                                  >
                                    <p className="text-[12.5px] font-semibold text-[#7E22CE] dark:text-[#D8B4FE]">
                                      <RichMathText text={step.title} />
                                    </p>
                                    {step.equation && (
                                      <p className="font-mono text-[13px] font-medium text-[#1D1D1F] dark:text-white">
                                        <RichMathText text={step.equation} />
                                      </p>
                                    )}
                                    <p className="text-[13.5px] leading-relaxed text-[#3A3A3C] dark:text-[#E5E5EA]">
                                      <RichMathText text={step.detail} />
                                    </p>
                                    {step.dipolesAndArrows && (
                                      <p className="text-[12.5px] leading-snug text-[#6E6E73] dark:text-[#A1A1A6] pt-0.5">
                                        <span className="font-semibold text-[#7E22CE] dark:text-[#D8B4FE]">
                                          Dipoles &amp; arrows:{' '}
                                        </span>
                                        <RichMathText text={step.dipolesAndArrows} />
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {note.points && note.points.length > 0 && (
                            <div className="space-y-3">
                              {note.points.map((pt, idx) => {
                                const semMatch = pt.match(
                                  /^(worked example(?:\s*\([^)]+\))?|why\s*\/\s*geometric intuition|geometric intuition|chain of analysis|evaluation trigger|examiner trap|formula|key equation|condition|assumption|implication|significance):\s*([\s\S]*)$/i
                                );
                                if (semMatch) {
                                  const prefix = semMatch[1];
                                  const body = semMatch[2];
                                  const isWorkedExample = /^worked example/i.test(prefix);
                                  const isTrap = /^examiner trap/i.test(prefix);
                                  return (
                                    <div
                                      key={`${note.code}-pt-${idx}`}
                                      className={`border-l-2 pl-3.5 py-2 my-2.5 rounded-r-xl space-y-1 ${
                                        isTrap
                                          ? 'border-[#D97706] dark:border-[#FFD60A] bg-[#FF9F0A]/[0.06] dark:bg-[#FF9F0A]/[0.09]'
                                          : isWorkedExample
                                            ? 'border-[#248A3D] dark:border-[#30D158] bg-[#30D158]/[0.06] dark:bg-[#30D158]/[0.08]'
                                            : 'border-[#0071E3] dark:border-[#0A84FF] bg-black/[0.015] dark:bg-white/[0.02]'
                                      }`}
                                    >
                                      <span
                                        className={`inline-block text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                                          isTrap
                                            ? 'text-[#9A5B00] dark:text-[#FFD60A] bg-[#FF9F0A]/15 dark:bg-[#FF9F0A]/20'
                                            : isWorkedExample
                                              ? 'text-[#1D6F31] dark:text-[#6EE78E] bg-[#30D158]/15 dark:bg-[#30D158]/20'
                                              : 'text-[#0058B0] dark:text-[#7DC4FF] bg-[#0071E3]/10 dark:bg-[#0A84FF]/15'
                                        }`}
                                      >
                                        {prefix}
                                      </span>
                                      <p className="text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                        <RichMathText text={body} />
                                      </p>
                                    </div>
                                  );
                                }
                                return (
                                  <ul
                                    key={`${note.code}-pt-${idx}`}
                                    className="pl-5 list-disc marker:text-[#0071E3] dark:marker:text-[#0A84FF] text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]"
                                  >
                                    <li>
                                      <RichMathText text={pt} />
                                    </li>
                                  </ul>
                                );
                              })}
                            </div>
                          )}

                          {note.diagramIds && note.diagramIds.length > 0 && (
                            <div className="space-y-3 pt-1">
                              {note.diagramIds.map((diagramId) =>
                                diagramId.startsWith('phys-') ? (
                                  <PhysicsDiagram
                                    key={diagramId}
                                    id={diagramId as PhysicsDiagramId}
                                  />
                                ) : diagramId.startsWith('econ-') ? (
                                  <EconomicsDiagram
                                    key={diagramId}
                                    id={diagramId as EconomicsDiagramId}
                                  />
                                ) : diagramId.startsWith('maths-') ? (
                                  <MathsDiagram
                                    key={diagramId}
                                    id={diagramId as MathsDiagramId}
                                  />
                                ) : (
                                  <ChemistryDiagram
                                    key={diagramId}
                                    id={diagramId as ChemistryDiagramId}
                                  />
                                )
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ) : (
            <section className="rounded-[18px] border border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-zinc-900/75 p-6 space-y-4">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <BookOpen className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                <span>Chapter Overview</span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-[#3A3A3C] dark:text-[#D1D1D6]">
                Full structured revision notes for {topic.subject} {subjectMeta.name} are coming soon.
                Review the official sub-topics, mandatory examiner keywords, and examiner report traps
                in the study panel, or jump straight into topical questions in Vault.
              </p>
              <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.08] border-t border-black/[0.06] dark:border-white/[0.08]">
                {topic.keySubtopics.map((sub) => (
                  <li
                    key={sub}
                    className="py-3 text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <RichMathText text={sub} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Bottom Prev / Next Chapter Bar */}
          <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.09] flex items-center justify-between gap-3 flex-wrap">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => onSelectTopic(prevTopic)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors cursor-pointer min-w-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="truncate max-w-[220px] sm:max-w-[300px]">
                  {prevTopic.code}. {prevTopic.title}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextTopic && (
              <button
                type="button"
                onClick={() => onSelectTopic(nextTopic)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors cursor-pointer min-w-0 ml-auto"
              >
                <span className="truncate max-w-[220px] sm:max-w-[300px]">
                  {nextTopic.code}. {nextTopic.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* Right Sticky Sidebar (stacks cleanly below main column on < 1024px) */}
        <aside className="lg:sticky lg:top-20 space-y-5 min-w-0">
          {/* Quick Actions */}
          <div className="rounded-[18px] border border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-zinc-900/75 p-4 space-y-2.5">
            <button
              type="button"
              onClick={() => onOpenTopicals(topic.id)}
              className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0071E3] dark:bg-[#0A84FF] px-4 text-[13px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] shadow-[0_2px_8px_rgba(0,113,227,0.22)] transition-all cursor-pointer"
            >
              <span>Practice Topic in Topicals</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onLaunchCambrillionPack(
                  topic.recommendedPackId || 'pack-foundations',
                  topic.subject
                )
              }
              className="w-full inline-flex h-9 items-center justify-center gap-1.5 rounded-xl text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors cursor-pointer"
            >
              <Diamond className="h-3.5 w-3.5" />
              <span>Play Cambrillion Pack</span>
            </button>
          </div>

          {/* Sub-Topics Table of Contents (synced 1:1 with Revision Notes) */}
          <section
            aria-label="Sub-Topics"
            className="rounded-[18px] border border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-zinc-900/75 p-4 space-y-2.5"
          >
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              <BookOpen className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
              <span>
                Sub-Topics ({hasRevisionNotes ? topic.revisionNotes!.length : topic.keySubtopics.length})
              </span>
            </div>
            {hasRevisionNotes ? (
              <nav aria-label="Chapter sub-topics table of contents" className="space-y-1">
                {topic.revisionNotes!.map((note) => {
                  const isActive = activeCode === note.code;
                  return (
                    <button
                      key={note.code}
                      type="button"
                      onClick={() => handleJumpToNote(note.code)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`w-full flex items-baseline gap-2.5 rounded-[10px] px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0071E3]/[0.09] dark:bg-[#0A84FF]/[0.15] text-[#0058B0] dark:text-[#7DC4FF]'
                          : 'text-[#1D1D1F] dark:text-[#E5E5EA] hover:bg-black/[0.035] dark:hover:bg-white/[0.05] hover:text-[#0071E3] dark:hover:text-[#64D2FF]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11.5px] font-semibold tabular-nums shrink-0 ${
                          isActive
                            ? 'text-[#0071E3] dark:text-[#0A84FF]'
                            : 'text-[#0071E3]/80 dark:text-[#0A84FF]/80'
                        }`}
                      >
                        {note.code}
                      </span>
                      <span className="text-[13.5px] font-medium leading-snug min-w-0">
                        <RichMathText text={note.title} />
                      </span>
                    </button>
                  );
                })}
              </nav>
            ) : (
              <ul className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                {topic.keySubtopics.map((sub) => (
                  <li key={sub} className="py-2 first:pt-0 last:pb-0">
                    <span className="block text-[13.5px] font-medium leading-snug text-[#3A3A3C] dark:text-[#D1D1D6]">
                      <RichMathText text={sub} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Mandatory Examiner Keywords */}
          <section className="rounded-[18px] border border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-zinc-900/75 p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              <KeyRound className="h-3.5 w-3.5 text-[#248A3D] dark:text-[#30D158]" />
              <span>Mandatory Examiner Keywords</span>
            </div>
            <p className="text-[12.5px] leading-relaxed font-mono text-[#1D6F31] dark:text-[#6EE78E]">
              {topic.requiredKeywords.map((kw, i) => (
                <span key={`${topic.id}-kw-${i}`}>
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[#8E8E93] mx-1.5">
                      ·
                    </span>
                  )}
                  <RichMathText text={kw} />
                </span>
              ))}
            </p>
          </section>

          {/* Common Examiner Report Traps */}
          <section className="rounded-[18px] border border-[#FF9F0A]/25 dark:border-[#FFD60A]/25 bg-[#FF9F0A]/[0.05] dark:bg-[#FF9F0A]/[0.08] p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#9A5B00] dark:text-[#FFD60A]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>Common Examiner Report Traps</span>
            </div>
            <ul className="space-y-2.5">
              {topic.examinerTraps.map((trap, idx) => (
                <li
                  key={`${topic.id}-trap-${idx}`}
                  className="rounded-r-[10px] border-l-[3px] border-[#D97706] dark:border-[#FFD60A] bg-[#FF9F0A]/[0.09] dark:bg-[#FF9F0A]/[0.12] pl-3 pr-2.5 py-2 text-[12.5px] leading-relaxed text-[#2C2C2E] dark:text-[#F5F5F7]"
                >
                  <RichMathText text={trap} />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
