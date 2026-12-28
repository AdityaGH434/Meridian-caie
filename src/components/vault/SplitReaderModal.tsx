import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModalScrollLock } from '../ui/ModalShell';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  ScanText,
  Eye,
  FileText,
  AlertTriangle,
  PenLine,
} from 'lucide-react';
import type { PastPaper, PaperQuestion } from '../../types/caie';
import { getTopicById } from '../../data/subjects';
import { computeDifficultyTier, computeThresholdPct } from '../../utils/caieLogic';

interface SplitReaderModalProps {
  paper: PastPaper;
  initialTab: 'ms' | 'er' | 'scratchpad';
  isActive?: boolean;
  isBookmarked: boolean;
  onToggleBookmark: (paperId: string) => void;
  onClose: () => void;
  onSendToDecoder: (question: PaperQuestion, paper: PastPaper) => void;
}

export function SplitReaderModal({
  paper,
  initialTab,
  isActive = true,
  isBookmarked,
  onToggleBookmark,
  onClose,
  onSendToDecoder,
}: SplitReaderModalProps) {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [rightTab, setRightTab] = useState<'ms' | 'er' | 'scratchpad'>(initialTab);
  const [showMsReveal, setShowMsReveal] = useState(initialTab === 'ms');
  const [scratchpad, setScratchpad] = useState('');

  const questions = paper.questions;
  const activeQuestion = questions[questionIdx];
  const pct = computeThresholdPct(paper.thresholdA, paper.maxMarks);
  const tier = computeDifficultyTier(paper.thresholdA, paper.maxMarks);
  const topic = activeQuestion ? getTopicById(activeQuestion.topicId) : undefined;

  useEffect(() => {
    if (!isActive) return;
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'INPUT' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (isTyping) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setRightTab('ms');
        setShowMsReveal((prev) => !prev);
      } else if (e.key.toLowerCase() === 'n' && questions.length > 1) {
        setQuestionIdx((prev) => (prev + 1) % questions.length);
      } else if (e.key.toLowerCase() === 'p' && questions.length > 1) {
        setQuestionIdx((prev) => (prev - 1 + questions.length) % questions.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isActive, onClose, questions.length]);

  useModalScrollLock(isActive);

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Split-screen reader for ${paper.paperCode}`}
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full h-full sm:rounded-2xl max-w-[1360px] flex flex-col overflow-hidden bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Frosted Apple Liquid Glass Reader Title Bar */}
        <div className="liquid-glass-bar flex h-13 shrink-0 items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[14px] font-semibold text-[#1D1D1F] dark:text-white whitespace-nowrap">
              {paper.paperCode}
            </span>
            <span className="text-black/20 dark:text-white/20 hidden sm:inline">·</span>
            <span className="text-[12px] text-[#6E6E73] dark:text-[#98989D] truncate hidden sm:inline tabular-nums">
              {paper.component} · Grade A: {paper.thresholdA}/{paper.maxMarks} ({pct}%) · {tier}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-[11px] text-[#8E8E93] mr-2 font-mono">
              Space: toggle MS · N: next
            </span>
            <button
              type="button"
              onClick={() => onToggleBookmark(paper.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark paper'}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 text-[12px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors"
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dual-Pane Split View */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.06] dark:divide-white/[0.1]">
          {/* Left Pane: Question Paper */}
          <div className="flex flex-col min-h-0 overflow-y-auto p-6 sm:p-8 bg-white dark:bg-[#1C1C1E]">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2 text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                <FileText className="h-3.5 w-3.5" />
                <span>Question Paper</span>
                {activeQuestion && (
                  <>
                    <span>·</span>
                    <span className="font-mono font-semibold text-[#1D1D1F] dark:text-white tabular-nums">
                      {activeQuestion.number}
                    </span>
                    <span>·</span>
                    <span className="tabular-nums">
                      [{activeQuestion.marks} {activeQuestion.marks === 1 ? 'mark' : 'marks'}]
                    </span>
                  </>
                )}
              </div>

              {questions.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionIdx((prev) => (prev - 1 + questions.length) % questions.length)
                    }
                    aria-label="Previous question"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#1D1D1F] dark:text-white hover:bg-black/[0.1]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2 font-mono text-[12px] tabular-nums text-[#6E6E73] dark:text-[#98989D]">
                    {questionIdx + 1}/{questions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuestionIdx((prev) => (prev + 1) % questions.length)}
                    aria-label="Next question"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#1D1D1F] dark:text-white hover:bg-black/[0.1]"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {activeQuestion ? (
              <div className="flex-1 flex flex-col justify-between pt-6 gap-8">
                <div>
                  {topic && (
                    <div className="mb-3 text-[12px] text-[#0071E3] dark:text-[#0A84FF] font-semibold">
                      Syllabus {topic.code} · {topic.title}
                    </div>
                  )}
                  <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] max-w-2xl">
                    {activeQuestion.prompt}
                  </p>

                  <div className="mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSendToDecoder(activeQuestion, paper)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors"
                    >
                      <ScanText className="h-3.5 w-3.5" />
                      <span>Grade in Decoder</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRightTab('ms');
                        setShowMsReveal((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{showMsReveal ? 'Hide Mark Scheme' : 'Reveal Mark Scheme'}</span>
                    </button>
                  </div>
                </div>

                <div className="apple-subsurface rounded-[14px] px-4 py-3 text-[12px] text-[#6E6E73] dark:text-[#98989D] flex flex-wrap items-center justify-between gap-3 tabular-nums">
                  <span>
                    Duration: <strong className="font-mono text-[#1D1D1F] dark:text-white">{paper.durationMinutes} min</strong>
                  </span>
                  <span>
                    Boundaries — A: <strong className="font-mono text-[#1D1D1F] dark:text-white">{paper.thresholdA}</strong> · B: <strong className="font-mono text-[#1D1D1F] dark:text-white">{paper.thresholdB}</strong> · C: <strong className="font-mono text-[#1D1D1F] dark:text-white">{paper.thresholdC}</strong> / {paper.maxMarks}
                  </span>
                </div>
              </div>
            ) : (
              <div className="pt-8 space-y-5 max-w-xl">
                <div className="text-[16px] font-semibold text-[#1D1D1F] dark:text-white">
                  Paper Threshold &amp; Session Overview
                </div>
                <p className="text-[14px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                  Detailed question-by-question excerpts for <span className="font-mono">{paper.paperCode}</span> are still being indexed. Use the official grade boundaries below for timed self-marking.
                </p>
                <div className="grid grid-cols-3 gap-3 pt-1 tabular-nums">
                  {[
                    { label: 'Grade A', val: paper.thresholdA },
                    { label: 'Grade B', val: paper.thresholdB },
                    { label: 'Grade C', val: paper.thresholdC },
                  ].map((b) => (
                    <div key={b.label} className="apple-subsurface rounded-[16px] p-4">
                      <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                        {b.label}
                      </div>
                      <div className="font-display text-[22px] font-bold text-[#1D1D1F] dark:text-white mt-0.5">
                        {b.val}/{paper.maxMarks}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Pane: MS / Examiner Report / Scratchpad */}
          <div className="flex flex-col min-h-0 bg-[#F5F5F7] dark:bg-[#141416]">
            <div className="flex items-center px-6 py-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
              <div className="inline-flex items-center p-0.5 rounded-full liquid-glass-track">
                {(['ms', 'er', 'scratchpad'] as const).map((tab) => {
                  const active = rightTab === tab;
                  const label =
                    tab === 'ms'
                      ? 'Mark Scheme'
                      : tab === 'er'
                        ? 'Examiner Report'
                        : 'Scratchpad';
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRightTab(tab)}
                      className={`px-3.5 py-1 text-[12px] font-medium rounded-full transition-all whitespace-nowrap cursor-pointer ${
                        active
                          ? 'liquid-glass-pill text-[#1D1D1F] dark:text-white'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              {rightTab === 'ms' && (
                <>
                  {!activeQuestion ? (
                    <p className="text-[14px] text-[#6E6E73] dark:text-[#98989D]">
                      Select a paper with indexed question prompts to inspect step-by-step M/A/B mark-scheme criteria.
                    </p>
                  ) : !showMsReveal ? (
                    <div className="flex flex-col items-start gap-4 max-w-md pt-6">
                      <div className="text-[16px] font-semibold text-[#1D1D1F] dark:text-white">
                        Mark scheme hidden for active recall
                      </div>
                      <p className="text-[13.5px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
                        Attempt the question in Scratchpad first, then press{' '}
                        <span className="font-mono text-[11.5px] px-1.5 py-0.5 rounded bg-black/[0.06] dark:bg-white/[0.12] text-[#1D1D1F] dark:text-white">
                          Space
                        </span>{' '}
                        or click below to check every mark.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowMsReveal(true)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Reveal Mark Scheme</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08] border-y border-black/[0.06] dark:border-white/[0.08]">
                        {activeQuestion.markScheme.map((point) => (
                          <div key={`${point.code}-${point.criterion}`} className="py-3.5 flex gap-4">
                            <span className="font-mono text-[12.5px] font-bold text-[#0071E3] dark:text-[#0A84FF] w-7 shrink-0 pt-0.5">
                              {point.code}
                            </span>
                            <div className="space-y-1 min-w-0">
                              <p className="text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed">
                                {point.criterion}
                              </p>
                              {point.requiredKeywords.length > 0 && (
                                <p className="text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                                  Required:{' '}
                                  <span className="font-mono text-[#248A3D] dark:text-[#30D158]">
                                    {point.requiredKeywords.join(' · ')}
                                  </span>
                                </p>
                              )}
                              {point.guidance && (
                                <p className="text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                                  Note: {point.guidance}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-[12px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                          Full-Mark Model Response
                        </h4>
                        <p className="text-[14px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {activeQuestion.modelAnswer}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}

              {rightTab === 'er' && (
                <div className="space-y-4 max-w-xl">
                  <div className="flex items-center gap-2 text-[#C93400] dark:text-[#FF9F0A] text-[12.5px] font-semibold">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>Principal Examiner Commentary</span>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {activeQuestion
                      ? activeQuestion.examinerNote
                      : 'Candidates frequently lost method marks on structured explanations by omitting required syllabus terminology and direction of change.'}
                  </p>
                  <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] text-[12.5px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed tabular-nums">
                    Difficulty: <strong className="text-[#1D1D1F] dark:text-white">{tier}</strong> — Grade A required {pct}% ({paper.thresholdA}/{paper.maxMarks}) in {paper.session} {paper.year}.
                  </div>
                </div>
              )}

              {rightTab === 'scratchpad' && (
                <div className="flex flex-col h-full gap-3">
                  <label
                    htmlFor="reader-scratchpad"
                    className="flex items-center gap-2 text-[12px] text-[#6E6E73] dark:text-[#98989D]"
                  >
                    <PenLine className="h-3.5 w-3.5" />
                    <span>Draft your answer before revealing the mark scheme</span>
                  </label>
                  <textarea
                    id="reader-scratchpad"
                    value={scratchpad}
                    onChange={(e) => setScratchpad(e.target.value)}
                    placeholder="Write your working steps, key definitions, or reaction conditions..."
                    className="flex-1 min-h-[260px] w-full resize-none rounded-[16px] bg-white dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.1] p-4 text-[14px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                  />
                  {activeQuestion && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onSendToDecoder(activeQuestion, paper)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF]"
                      >
                        <ScanText className="h-3.5 w-3.5" />
                        <span>Cross-check in Decoder</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
