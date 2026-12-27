import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Diamond,
  KeyRound,
  ScanText,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';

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
  useEffect(() => {
    if (!isActive || !topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, topic, onClose]);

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

  return (
    <AnimatePresence>
      {topic && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex justify-end bg-black/40 dark:bg-black/65 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Syllabus details for ${topic.code} ${topic.title}`}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] h-full bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-md border-l border-black/[0.08] dark:border-white/[0.12] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="shrink-0 px-6 py-5 border-b border-black/[0.06] dark:border-white/[0.08] flex items-start justify-between gap-4">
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
                <h2 className="font-display text-[20px] leading-snug font-bold tracking-tight text-[#1D1D1F] dark:text-white">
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
                aria-label="Close syllabus drawer"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5 space-y-6">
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

            {/* Pinned Action Footer */}
            <div className="shrink-0 px-6 py-4 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC]/90 dark:bg-[#141416]/90 space-y-2">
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
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] dark:bg-white px-4 text-[12.5px] font-semibold text-white dark:text-[#1D1D1F] hover:opacity-90 transition-opacity"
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
                  className="w-full inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] px-4 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.08] dark:hover:bg-white/[0.14] transition-colors"
                >
                  <span>View Topical Questions in Vault</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
