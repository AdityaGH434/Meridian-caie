import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Diamond,
  FileText,
  KeyRound,
  ScanText,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';
import { useModalEscape, useModalScrollLock } from '../ui/ModalShell';
import { ChemistryDiagram } from './ChemistryDiagrams';

function renderHighlightedDefinition(text: string, keywords: string[]) {
  const cleanKeywords = [...new Set(keywords.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (cleanKeywords.length === 0) {
    return <FormattedSciText text={text} />;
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
            <FormattedSciText text={part} />
          </mark>
        ) : (
          <FormattedSciText key={idx} text={part} />
        )
      )}
    </>
  );
}

interface SyllabusTopicDrawerProps {
  topic: SyllabusTopic | null;
  isActive?: boolean;
  onClose: () => void;
  onSendToDecoder: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onFilterTopicals?: (topicId: string) => void;
}

export function SyllabusTopicDrawer({
  topic,
  isActive = true,
  onClose,
  onSendToDecoder,
  onLaunchCambrillionPack,
  onFilterTopicals,
}: SyllabusTopicDrawerProps) {
  const isOpen = Boolean(isActive && topic);
  useModalScrollLock(isOpen);
  useModalEscape(isOpen, onClose);

  const [openCodes, setOpenCodes] = useState<string[]>([]);

  useEffect(() => {
    if (topic?.revisionNotes && topic.revisionNotes.length > 0) {
      setOpenCodes([topic.revisionNotes[0].code]);
    } else {
      setOpenCodes([]);
    }
  }, [topic?.id]);

  const toggleSubtopic = (code: string) => {
    setOpenCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const allExpanded =
    Boolean(topic?.revisionNotes?.length) &&
    topic!.revisionNotes!.every((note) => openCodes.includes(note.code));

  const handleToggleAll = () => {
    if (!topic?.revisionNotes) return;
    setOpenCodes(allExpanded ? [] : topic.revisionNotes.map((n) => n.code));
  };

  const handleGradeInDecoder = () => {
    if (!topic) return;
    onSendToDecoder({
      subject: topic.subject,
      paperCode: `CAIE ${topic.subject} · Topic ${topic.code}`,
      topicId: topic.id,
      marksAvailable: topic.subject === '9708' ? 8 : 4,
      questionText: '',
      markSchemeText: '',
    });
    onClose();
  };

  const drawerContent = (
    <AnimatePresence>
      {topic && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Syllabus details for ${topic.code} ${topic.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl p-6 space-y-6"
          >
            {/* Header */}
            <div className="pb-4 border-b border-black/[0.06] dark:border-white/[0.08] flex items-start justify-between gap-4">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  <span className="font-mono px-2 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.12] text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {topic.subject} {SUBJECTS[topic.subject].shortName} · {topic.code}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      topic.level === 'A2'
                        ? 'bg-[#BF5AF2]/15 text-[#8944AB] dark:text-[#BF5AF2]'
                        : 'bg-[#0071E3]/12 text-[#0071E3] dark:text-[#0A84FF]'
                    }`}
                  >
                    {topic.level} Level
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      topic.examWeight === 'High'
                        ? 'bg-[#FF3B30]/12 text-[#C62828] dark:text-[#FF6961]'
                        : 'bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#A1A1A6]'
                    }`}
                  >
                    {topic.examWeight} Yield
                  </span>
                </div>
                <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                  {topic.code}. {topic.title}
                </h2>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {topic.paperComponents.map((comp) => (
                    <span
                      key={comp}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-[#3A3A3C] dark:text-[#D1D1D6]"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close syllabus modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6">
              {/* Sub-topics */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                  <BookOpen className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
                  <span>Official Sub-topics ({topic.keySubtopics.length})</span>
                </div>
                <ul className="divide-y divide-black/[0.05] dark:divide-white/[0.07] border-y border-black/[0.05] dark:border-white/[0.07]">
                  {topic.keySubtopics.map((sub) => (
                    <li
                      key={sub}
                      className="py-3 text-[13.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]"
                    >
                      <FormattedSciText text={sub} />
                    </li>
                  ))}
                </ul>
              </section>

              {/* Revision Notes (2025–2027 AS & A2 Level Chemistry) */}
              {topic.revisionNotes && topic.revisionNotes.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                      <FileText className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
                      <span>Revision Notes ({topic.revisionNotes.length})</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleAll}
                      className="text-[11.5px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline cursor-pointer"
                    >
                      {allExpanded ? 'Collapse all' : 'Expand all'}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {topic.revisionNotes.map((note) => {
                      const isExpanded = openCodes.includes(note.code);
                      return (
                        <div
                          key={note.code}
                          className="rounded-[16px] border border-black/[0.08] dark:border-white/[0.1] bg-[#FAFAFC]/70 dark:bg-white/[0.025] overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSubtopic(note.code)}
                            aria-expanded={isExpanded}
                            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-black/[0.025] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                          >
                            <div className="min-w-0 flex items-baseline gap-2.5">
                              <span className="font-mono text-[11.5px] font-semibold text-[#0071E3] dark:text-[#0A84FF] shrink-0">
                                {note.code}
                              </span>
                              <span className="text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                                <FormattedSciText text={note.title} />
                              </span>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#6E6E73] dark:text-[#98989D] transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="px-4 pb-4 pt-1 space-y-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                              {note.summary && (
                                <p className="text-[13px] leading-relaxed text-[#3A3A3C] dark:text-[#D1D1D6]">
                                  <FormattedSciText text={note.summary} />
                                </p>
                              )}

                              {note.definitions && note.definitions.length > 0 && (
                                <div className="space-y-2">
                                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#98989D]">
                                    Mark-Scheme Definitions
                                  </p>
                                  <div className="space-y-2">
                                    {note.definitions.map((def, idx) => (
                                      <div
                                        key={`${note.code}-def-${idx}`}
                                        className="rounded-[12px] border border-[#0071E3]/20 dark:border-[#0A84FF]/25 bg-[#0071E3]/[0.045] dark:bg-[#0A84FF]/[0.08] p-3.5 space-y-1.5"
                                      >
                                        <p className="text-[12px] font-semibold text-[#0058B0] dark:text-[#7DC4FF]">
                                          <FormattedSciText text={def.term} />
                                        </p>
                                        <p className="text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                          {renderHighlightedDefinition(def.text, def.keywords)}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {note.equations && note.equations.length > 0 && (
                                <div className="space-y-2">
                                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#98989D]">
                                    Key Equations &amp; Units
                                  </p>
                                  <div className="grid grid-cols-1 gap-2">
                                    {note.equations.map((eq, idx) => (
                                      <div
                                        key={`${note.code}-eq-${idx}`}
                                        className="rounded-[12px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-zinc-900/90 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                                      >
                                        <div className="min-w-0">
                                          <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D] block">
                                            <FormattedSciText text={eq.label} />
                                          </span>
                                          <span className="font-mono text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white">
                                            <FormattedSciText text={eq.expr} />
                                          </span>
                                        </div>
                                        {eq.note && (
                                          <span className="text-[11.5px] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-right shrink-0 max-w-[260px]">
                                            <FormattedSciText text={eq.note} />
                                          </span>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {note.table && (
                                <div className="space-y-1.5">
                                  {note.table.caption && (
                                    <p className="text-[11px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                                      <FormattedSciText text={note.table.caption} />
                                    </p>
                                  )}
                                  <div className="overflow-x-auto rounded-[12px] border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-zinc-900/90">
                                    <table className="w-full text-left border-collapse text-[12px]">
                                      <thead>
                                        <tr className="bg-black/[0.035] dark:bg-white/[0.06] border-b border-black/[0.08] dark:border-white/[0.1]">
                                          {note.table.headers.map((h) => (
                                            <th
                                              key={h}
                                              className="px-3 py-2 font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap"
                                            >
                                              <FormattedSciText text={h} />
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                                        {note.table.rows.map((row, rIdx) => (
                                          <tr
                                            key={`${note.code}-row-${rIdx}`}
                                            className="align-top"
                                          >
                                            {row.map((cell, cIdx) => (
                                              <td
                                                key={`${note.code}-cell-${rIdx}-${cIdx}`}
                                                className={`px-3 py-2 leading-snug ${
                                                  cIdx === 0
                                                    ? 'font-medium text-[#1D1D1F] dark:text-[#F5F5F7]'
                                                    : 'text-[#3A3A3C] dark:text-[#D1D1D6]'
                                                }`}
                                              >
                                                <FormattedSciText text={cell} />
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
                                <div className="space-y-2">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#7E22CE] dark:text-[#D8B4FE]">
                                      Mechanism · <FormattedSciText text={note.mechanism.name} />
                                    </p>
                                    <span className="text-[11px] font-mono text-[#6E6E73] dark:text-[#A1A1A6]">
                                      <FormattedSciText text={note.mechanism.reagents} />
                                    </span>
                                  </div>
                                  <div className="space-y-2">
                                    {note.mechanism.steps.map((step, idx) => (
                                      <div
                                        key={`${note.code}-mech-${idx}`}
                                        className="rounded-[12px] border border-[#BF5AF2]/25 dark:border-[#BF5AF2]/30 bg-[#BF5AF2]/[0.05] dark:bg-[#BF5AF2]/[0.09] p-3 space-y-1"
                                      >
                                        <p className="text-[11.5px] font-semibold text-[#7E22CE] dark:text-[#D8B4FE]">
                                          <FormattedSciText text={step.title} />
                                        </p>
                                        {step.equation && (
                                          <p className="font-mono text-[12px] font-medium text-[#1D1D1F] dark:text-white">
                                            <FormattedSciText text={step.equation} />
                                          </p>
                                        )}
                                        <p className="text-[12.5px] leading-relaxed text-[#3A3A3C] dark:text-[#E5E5EA]">
                                          <FormattedSciText text={step.detail} />
                                        </p>
                                        {step.dipolesAndArrows && (
                                          <p className="text-[12px] leading-snug text-[#6E6E73] dark:text-[#A1A1A6] pt-0.5">
                                            <span className="font-semibold text-[#7E22CE] dark:text-[#D8B4FE]">
                                              Dipoles &amp; arrows:{' '}
                                            </span>
                                            <FormattedSciText text={step.dipolesAndArrows} />
                                          </p>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {note.points && note.points.length > 0 && (
                                <ul className="space-y-1.5 pl-4 list-disc marker:text-[#0071E3] dark:marker:text-[#0A84FF] text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                  {note.points.map((pt, idx) => (
                                    <li key={`${note.code}-pt-${idx}`}>
                                      <FormattedSciText text={pt} />
                                    </li>
                                  ))}
                                </ul>
                              )}

                              {note.diagramIds && note.diagramIds.length > 0 && (
                                <div className="space-y-3 pt-1">
                                  {note.diagramIds.map((diagramId) => (
                                    <ChemistryDiagram key={diagramId} id={diagramId} />
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Mandatory Examiner Keywords */}
              <section className="space-y-3">
                <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                  <KeyRound className="h-3.5 w-3.5 text-[#248A3D] dark:text-[#30D158]" />
                  <span>Mandatory Examiner Keywords</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topic.requiredKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="font-mono text-[11.5px] font-medium px-3 py-1 rounded-full bg-[#34C759]/[0.1] dark:bg-[#30D158]/[0.14] text-[#1D6F31] dark:text-[#6EE78E] border border-[#34C759]/20"
                    >
                      <FormattedSciText text={kw} />
                    </span>
                  ))}
                </div>
              </section>

              {/* Common Examiner Report Traps */}
              <section className="space-y-3">
                <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#9A5B00] dark:text-[#FFD60A]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Common Examiner Report Traps</span>
                </div>
                <div className="space-y-3">
                  {topic.examinerTraps.map((trap, idx) => (
                    <div
                      key={`${topic.id}-trap-${idx}`}
                      className="rounded-[16px] bg-[#FF9F0A]/[0.09] dark:bg-[#FF9F0A]/[0.13] border border-[#FF9F0A]/25 p-5 text-[13px] leading-relaxed text-[#3A3A3C] dark:text-[#F5F5F7]"
                    >
                      <FormattedSciText text={trap} />
                    </div>
                  ))}
                </div>
              </section>

            </div>

            {/* Action Footer */}
            <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleGradeInDecoder}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors cursor-pointer"
                >
                  <ScanText className="h-3.5 w-3.5" />
                  <span>Open in AI Decoder</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onLaunchCambrillionPack(
                      topic.recommendedPackId || 'pack-foundations',
                      topic.subject
                    );
                    onClose();
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] dark:bg-white px-4 text-[12.5px] font-semibold text-white dark:text-[#1D1D1F] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Diamond className="h-3.5 w-3.5" />
                  <span>Play Cambrillion Pack</span>
                </button>
              </div>

              {onFilterTopicals && (
                <button
                  type="button"
                  onClick={() => {
                    onFilterTopicals(topic.id);
                    onClose();
                  }}
                  className="w-full inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] px-4 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.08] dark:hover:bg-white/[0.14] transition-colors cursor-pointer"
                >
                  <span>View Topical Questions in Vault</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined'
    ? createPortal(drawerContent, document.body)
    : drawerContent;
}
