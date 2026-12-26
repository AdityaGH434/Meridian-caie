import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  Share2,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import { KEYWORD_SNIPER_PROMPTS, THRESHOLD_PAIRS } from '../../data/games';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode } from '../../types/caie';
import {
  checkKeywordSniperAnswer,
  computeThresholdPct,
  evaluateThresholdGuess,
  filterBySubjectScope,
} from '../../utils/caieLogic';
import { ShareCardModal } from './ShareCardModal';

export type QuickDrillId = 'sniper' | 'threshold';

interface QuickDrillModalProps {
  drillId: QuickDrillId;
  activeSubject: SubjectCode;
  streakDays: number;
  thresholdBestStreak: number;
  onRecordSingleAttempt: (
    topicId: string,
    subject: SubjectCode,
    correct: boolean,
    xpDelta: number
  ) => void;
  onUpdateThresholdBest: (streak: number) => void;
  onClose: () => void;
}

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

export function QuickDrillModal({
  drillId,
  activeSubject,
  streakDays,
  thresholdBestStreak,
  onRecordSingleAttempt,
  onUpdateThresholdBest,
  onClose,
}: QuickDrillModalProps) {
  const [allSubjectsMix, setAllSubjectsMix] = useState(false);
  const [shareData, setShareData] = useState<{
    mode: string;
    scoreLabel: string;
    grid: string;
    xpEarned: number;
  } | null>(null);

  const subjectMeta = SUBJECTS[activeSubject];
  const scopeLabel = allSubjectsMix
    ? 'All Subjects'
    : `${activeSubject} ${subjectMeta.shortName}`;

  const sniperDeck = useMemo(
    () => filterBySubjectScope(KEYWORD_SNIPER_PROMPTS, activeSubject, allSubjectsMix),
    [activeSubject, allSubjectsMix]
  );

  const thresholdDeck = useMemo(
    () => filterBySubjectScope(THRESHOLD_PAIRS, activeSubject, allSubjectsMix),
    [activeSubject, allSubjectsMix]
  );

  // Keyword Sniper state
  const [sniperIdx, setSniperIdx] = useState(0);
  const [sniperInput, setSniperInput] = useState('');
  const [sniperShowHint, setSniperShowHint] = useState(false);
  const [sniperVerdict, setSniperVerdict] = useState<'correct' | 'wrong' | null>(null);
  const [sniperHistory, setSniperHistory] = useState<boolean[]>([]);

  // Threshold Guesser state
  const [thIdx, setThIdx] = useState(0);
  const [thStreak, setThStreak] = useState(0);
  const [thHistory, setThHistory] = useState<boolean[]>([]);
  const [thOutcome, setThOutcome] = useState<{
    correct: boolean;
    basePct: number;
    challengerPct: number;
    outcome: 'higher' | 'lower' | 'equal';
  } | null>(null);

  useEffect(() => {
    setSniperIdx(0);
    setSniperInput('');
    setSniperShowHint(false);
    setSniperVerdict(null);
    setSniperHistory([]);

    setThIdx(0);
    setThOutcome(null);
    setThHistory([]);
  }, [activeSubject, allSubjectsMix, drillId]);

  const currentSniper = sniperDeck[sniperIdx % Math.max(1, sniperDeck.length)];
  const currentPair = thresholdDeck[thIdx % Math.max(1, thresholdDeck.length)];

  const submitSniper = (e: React.FormEvent) => {
    e.preventDefault();
    if (sniperVerdict || !sniperInput.trim() || !currentSniper) return;
    const isCorrect = checkKeywordSniperAnswer(
      sniperInput,
      currentSniper.acceptedAnswers
    );
    setSniperVerdict(isCorrect ? 'correct' : 'wrong');
    setSniperHistory((prev) => [...prev, isCorrect]);
    onRecordSingleAttempt(
      currentSniper.topicId,
      currentSniper.subject,
      isCorrect,
      isCorrect ? 30 : 5
    );
  };

  const nextSniper = () => {
    setSniperIdx((prev) => (prev + 1) % Math.max(1, sniperDeck.length));
    setSniperInput('');
    setSniperShowHint(false);
    setSniperVerdict(null);
  };

  const guessThreshold = (guess: 'higher' | 'lower') => {
    if (thOutcome || !currentPair) return;
    const evalRes = evaluateThresholdGuess(
      currentPair.basePaper.thresholdA,
      currentPair.basePaper.maxMarks,
      currentPair.challengerPaper.thresholdA,
      currentPair.challengerPaper.maxMarks,
      guess
    );
    setThOutcome(evalRes);
    setThHistory((prev) => [...prev, evalRes.correct]);
    if (evalRes.correct) {
      const nextStreak = thStreak + 1;
      setThStreak(nextStreak);
      if (nextStreak > thresholdBestStreak) {
        onUpdateThresholdBest(nextStreak);
      }
      onRecordSingleAttempt(`${currentPair.subject}-1`, currentPair.subject, true, 25);
    } else {
      setThStreak(0);
    }
  };

  const nextThresholdPair = () => {
    setThIdx((prev) => (prev + 1) % Math.max(1, thresholdDeck.length));
    setThOutcome(null);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 dark:bg-black/70 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={drillId === 'sniper' ? 'Keyword Sniper Quick Drill' : 'Threshold Guesser Quick Drill'}
    >
      <div className="apple-card w-full max-w-2xl max-h-[88vh] flex flex-col rounded-[24px] overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#0071E3] dark:text-[#0A84FF]">
              Quick Drill · {drillId === 'threshold' ? `Best streak ${thresholdBestStreak}` : scopeLabel}
            </div>
            <h3 className="font-display text-[18px] font-bold text-[#1D1D1F] dark:text-white truncate">
              {drillId === 'sniper' ? 'Keyword Sniper' : 'Threshold Guesser'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] border border-black/[0.04] dark:border-white/[0.06]"
              role="group"
              aria-label="Filter Quick Drill subject scope"
            >
              <button
                type="button"
                aria-pressed={!allSubjectsMix}
                onClick={() => setAllSubjectsMix(false)}
                className={`relative px-2.5 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap tabular-nums ${
                  !allSubjectsMix
                    ? 'text-[#0071E3] dark:text-[#0A84FF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                {!allSubjectsMix && (
                  <motion.span
                    layoutId="drill-scope-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  />
                )}
                <span className="relative z-10">{activeSubject}</span>
              </button>
              <button
                type="button"
                aria-pressed={allSubjectsMix}
                onClick={() => setAllSubjectsMix(true)}
                className={`relative px-2.5 py-1 text-[11.5px] font-medium rounded-full transition-colors whitespace-nowrap ${
                  allSubjectsMix
                    ? 'text-[#0071E3] dark:text-[#0A84FF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                {allSubjectsMix && (
                  <motion.span
                    layoutId="drill-scope-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  />
                )}
                <span className="relative z-10">All</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick drill"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {drillId === 'sniper' && currentSniper && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
                  <span className="font-mono font-semibold text-[#1D1D1F] dark:text-white">
                    {currentSniper.paperCode}
                  </span>
                  <span>·</span>
                  <span>{scopeLabel}</span>
                  <span>·</span>
                  <span>
                    {(sniperIdx % sniperDeck.length) + 1}/{sniperDeck.length}
                  </span>
                </span>
                <span>
                  {sniperHistory.filter(Boolean).length}/{sniperHistory.length} sniped
                </span>
              </div>

              <div className="space-y-2 py-2">
                <div className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D]">
                  {currentSniper.questionStem}
                </div>
                <p className="font-display text-[20px] leading-snug font-semibold text-[#1D1D1F] dark:text-white">
                  {currentSniper.blankedSentence}
                </p>
              </div>

              <form onSubmit={submitSniper} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  autoFocus
                  aria-label="Missing Cambridge mark-scheme keyword"
                  value={sniperInput}
                  disabled={Boolean(sniperVerdict)}
                  onChange={(e) => setSniperInput(e.target.value)}
                  placeholder="Type the exact 1–2 missing keywords..."
                  className="w-full sm:flex-1 h-11 shrink-0 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.08] px-5 text-[14px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                />
                {!sniperVerdict ? (
                  <button
                    type="submit"
                    className="h-11 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 text-[13px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] whitespace-nowrap"
                  >
                    Check
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextSniper}
                    className="h-11 rounded-full bg-[#1D1D1F] dark:bg-white px-6 text-[13px] font-semibold text-white dark:text-[#1D1D1F] whitespace-nowrap"
                  >
                    Next Prompt
                  </button>
                )}
              </form>

              {!sniperVerdict && (
                <button
                  type="button"
                  onClick={() => setSniperShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-white"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{sniperShowHint ? currentSniper.hint : 'Show examiner hint'}</span>
                </button>
              )}

              {sniperVerdict && (
                <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-[12.5px] leading-relaxed">
                    <div
                      className={`font-semibold flex items-center gap-1.5 ${
                        sniperVerdict === 'correct'
                          ? 'text-[#248A3D] dark:text-[#30D158]'
                          : 'text-[#FF3B30] dark:text-[#FF453A]'
                      }`}
                    >
                      {sniperVerdict === 'correct' ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Exact mark-scheme phrasing! (+30 XP)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          <span>
                            Expected:{' '}
                            <span className="font-mono">{currentSniper.acceptedAnswers[0]}</span>
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-[#6E6E73] dark:text-[#98989D]">
                      {currentSniper.markNote}
                    </p>
                  </div>
                  {sniperHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setShareData({
                          mode: `Keyword Sniper (${scopeLabel})`,
                          scoreLabel: `${sniperHistory.filter(Boolean).length}/${sniperHistory.length}`,
                          grid: sniperHistory.map((ok) => (ok ? '🟩' : '🟥')).join(''),
                          xpEarned: sniperHistory.filter(Boolean).length * 30,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0071E3] dark:text-[#0A84FF] shrink-0"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {drillId === 'threshold' && currentPair && (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                <span>
                  {scopeLabel} · Current streak:{' '}
                  <strong className="font-semibold text-[#1D1D1F] dark:text-white">{thStreak}</strong>
                </span>
                <span>
                  Round {(thIdx % thresholdDeck.length) + 1}/{thresholdDeck.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="apple-subsurface rounded-[18px] p-5 space-y-4">
                  <div className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                    Reference Paper
                  </div>
                  <div>
                    <div className="font-mono text-[17px] font-semibold text-[#1D1D1F] dark:text-white">
                      {currentPair.basePaper.paperCode}
                    </div>
                    <div className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] mt-0.5">
                      {currentPair.basePaper.component} · {currentPair.basePaper.session}{' '}
                      {currentPair.basePaper.year}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] tabular-nums">
                    <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                      Official Grade A
                    </div>
                    <div className="font-display text-[32px] leading-tight font-bold text-[#1D1D1F] dark:text-white">
                      {computeThresholdPct(
                        currentPair.basePaper.thresholdA,
                        currentPair.basePaper.maxMarks
                      )}
                      %
                      <span className="text-[13px] font-normal text-[#6E6E73] dark:text-[#98989D] ml-2">
                        ({currentPair.basePaper.thresholdA}/{currentPair.basePaper.maxMarks})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="apple-subsurface rounded-[18px] p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                      Challenger Paper
                    </div>
                    <div>
                      <div className="font-mono text-[17px] font-semibold text-[#1D1D1F] dark:text-white">
                        {currentPair.challengerPaper.paperCode}
                      </div>
                      <div className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] mt-0.5">
                        {currentPair.challengerPaper.component} · {currentPair.challengerPaper.session}{' '}
                        {currentPair.challengerPaper.year}
                      </div>
                    </div>
                  </div>

                  {!thOutcome ? (
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => guessThreshold('higher')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] px-4 py-2.5 text-[13px] font-semibold text-[#1D1D1F] dark:text-white hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#0A84FF] dark:hover:text-[#0A84FF] shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-colors"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                        <span>Higher %</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => guessThreshold('lower')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] px-4 py-2.5 text-[13px] font-semibold text-[#1D1D1F] dark:text-white hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#0A84FF] dark:hover:text-[#0A84FF] shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-colors"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                        <span>Lower %</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] tabular-nums">
                      <div className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                        Official Grade A
                      </div>
                      <div
                        className={`font-display text-[32px] leading-tight font-bold ${
                          thOutcome.correct
                            ? 'text-[#248A3D] dark:text-[#30D158]'
                            : 'text-[#FF3B30] dark:text-[#FF453A]'
                        }`}
                      >
                        {thOutcome.challengerPct}%
                        <span className="text-[13px] font-normal text-[#6E6E73] dark:text-[#98989D] ml-2">
                          ({currentPair.challengerPaper.thresholdA}/{currentPair.challengerPaper.maxMarks})
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {thOutcome && (
                <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-[12.5px]">
                    <div
                      className={`font-semibold ${
                        thOutcome.correct
                          ? 'text-[#248A3D] dark:text-[#30D158]'
                          : 'text-[#FF3B30] dark:text-[#FF453A]'
                      }`}
                    >
                      {thOutcome.correct
                        ? 'Spot on! Streak continues.'
                        : `Missed — it was ${thOutcome.outcome} (${thOutcome.challengerPct}% vs ${thOutcome.basePct}%).`}
                    </div>
                    <p className="text-[#6E6E73] dark:text-[#98989D]">
                      {currentPair.contextNote}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setShareData({
                          mode: `Threshold Guesser (${scopeLabel})`,
                          scoreLabel: `${thHistory.filter(Boolean).length}/${thHistory.length}`,
                          grid: thHistory.map((ok) => (ok ? '🟩' : '🟥')).join(''),
                          xpEarned: thHistory.filter(Boolean).length * 25,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] dark:text-white"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share</span>
                    </button>
                    <button
                      type="button"
                      onClick={nextThresholdPair}
                      className="rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF]"
                    >
                      Next Pair
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {shareData && (
        <ShareCardModal
          mode={shareData.mode}
          scoreLabel={shareData.scoreLabel}
          grid={shareData.grid}
          xpEarned={shareData.xpEarned}
          streakDays={streakDays}
          onClose={() => setShareData(null)}
        />
      )}
    </div>
  );
}
