import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Diamond,
  KeyRound,
  Loader2,
  ScanText,
  Sparkles,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';

interface GeneratedPracticeQuestion {
  paperRef: string;
  marksAvailable: number;
  questionText: string;
  markSchemeText: string;
  examinerTrapFocus: string;
  commandWord: string;
}

interface SyllabusTopicDrawerProps {
  topic: SyllabusTopic | null;
  onClose: () => void;
  onSendToDecoder: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onFilterTopicals?: (topicId: string) => void;
}

export function SyllabusTopicDrawer({
  topic,
  onClose,
  onSendToDecoder,
  onLaunchCambrillionPack,
  onFilterTopicals,
}: SyllabusTopicDrawerProps) {
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<GeneratedPracticeQuestion | null>(null);

  useEffect(() => {
    setGenerating(false);
    setGenError(null);
    setGenerated(null);
  }, [topic?.id]);

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  const handleGenerateQuestion = async () => {
    if (!topic) return;
    setGenerating(true);
    setGenError(null);
    setGenerated(null);

    try {
      const res = await fetch('/api/generate-practice-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode: topic.subject,
          topicCode: topic.code,
          topicTitle: topic.title,
          level: topic.level,
          paperComponents: topic.paperComponents,
          keySubtopics: topic.keySubtopics,
          examinerTraps: topic.examinerTraps,
          requiredKeywords: topic.requiredKeywords,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setGenError(
          payload?.error || 'Could not generate a practice question right now.'
        );
        return;
      }
      setGenerated(payload.question as GeneratedPracticeQuestion);
    } catch {
      setGenError('Network error contacting the AI examiner. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleGradeInDecoder = () => {
    if (!topic) return;
    onSendToDecoder({
      subject: topic.subject,
      paperCode: generated?.paperRef || `CAIE ${topic.subject} · Topic ${topic.code}`,
      topicId: topic.id,
      marksAvailable: generated?.marksAvailable ?? (topic.subject === '9708' ? 8 : 4),
      questionText:
        generated?.questionText ||
        `Practice question on ${topic.code} ${topic.title} (${topic.level}): ${topic.keySubtopics[0] ?? topic.title}`,
      markSchemeText:
        generated?.markSchemeText ||
        `Required keywords: ${topic.requiredKeywords.join('; ')}. Avoid trap: ${topic.examinerTraps[0] ?? ''}`,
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

              {/* AI Practice Question Preview */}
              {(generating || genError || generated) && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#0071E3] dark:text-[#0A84FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>AI Practice Question</span>
                  </div>

                  {generating && (
                    <div className="rounded-[16px] bg-black/[0.03] dark:bg-white/[0.06] p-4 flex items-center gap-2.5 text-[13px] text-[#6E6E73] dark:text-[#98989D]">
                      <Loader2 className="h-4 w-4 animate-spin text-[#0071E3]" />
                      <span>Drafting a CAIE {topic.subject} question &amp; mark scheme...</span>
                    </div>
                  )}

                  {genError && (
                    <div
                      role="alert"
                      className="rounded-[14px] bg-[#FF3B30]/10 border border-[#FF3B30]/25 p-3.5 space-y-2.5 text-[12.5px] text-[#C62828] dark:text-[#FF6961]"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{genError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleGradeInDecoder}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#2C2C2E] px-3 py-1 text-[11.5px] font-semibold text-[#1D1D1F] dark:text-white border border-black/[0.08] dark:border-white/[0.12] hover:bg-black/[0.04]"
                      >
                        <ScanText className="h-3 w-3" />
                        <span>Open Chapter in Decoder</span>
                      </button>
                    </div>
                  )}

                  {generated && (
                    <div className="rounded-[16px] bg-[#0071E3]/[0.06] dark:bg-[#0A84FF]/[0.1] border border-[#0071E3]/20 p-5 space-y-4">
                      <div className="flex items-center justify-between gap-2 text-[11.5px] font-mono text-[#0071E3] dark:text-[#0A84FF]">
                        <span className="font-semibold">{generated.paperRef}</span>
                        <span>
                          {generated.commandWord} · [{generated.marksAvailable} marks]
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                        <FormattedSciText text={generated.questionText} />
                      </p>
                      <div className="text-[12px] leading-relaxed text-[#9A5B00] dark:text-[#FFD60A] bg-[#FF9F0A]/10 rounded-[12px] px-3.5 py-2.5">
                        <strong>Trap tested:</strong>{' '}
                        <FormattedSciText text={generated.examinerTrapFocus} />
                      </div>
                      <button
                        type="button"
                        onClick={handleGradeInDecoder}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors"
                      >
                        <ScanText className="h-3.5 w-3.5" />
                        <span>Answer &amp; Grade in Decoder</span>
                      </button>
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Pinned Action Footer */}
            <div className="shrink-0 px-6 py-4 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC]/90 dark:bg-[#141416]/90 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={generating}
                  onClick={handleGenerateQuestion}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-60 transition-colors"
                >
                  {generating ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>{generated ? 'Regenerate AI Question' : 'AI Practice Question'}</span>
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
