import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Diamond,
  RotateCcw,
  Share2,
  Loader2,
  XCircle,
  Sparkles,
  Clock,
  Volume2,
  VolumeX,
  Users,
  Layers,
  Calendar,
  Plus,
  Minus,
  Trophy,
} from 'lucide-react';
import { CAIE_DOMAIN_ADAPTER, type TopicPack } from '../../lib/cambrillion-data';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode } from '../../types/caie';
import {
  AUTO_ADVANCE_MS,
  MAX_SCORE,
  QUESTION_TIME_LIMIT_SEC,
  REVEAL_DURATION_MS,
  TOTAL_QUESTIONS,
  buildCambrillionShareCard,
  buildPartyShareCard,
  getCachedAiVerdict,
  getMissedCambrillionPull,
  getThreeLearningAnswers,
  getTodaySeed,
  isAllowedCambrillionInput,
  mapScoreToTier,
  matchCambrillionEntry,
  pickDailyCambrillionRun,
  pickTopicPackRun,
  setCachedAiVerdict,
  type CambrillionRoundResult,
  type PartyStanding,
} from '../../utils/cambrillionLogic';
import { cambrillionSynth } from '../../utils/cambrillionAudio';

interface CambrillionGameProps {
  activeSubject: SubjectCode;
  allSubjectsMix: boolean;
  scopeLabel: string;
  streakDays: number;
  bestScore: number | null;
  initialPackId?: string;
  packRequestId?: number;
  onCompleteGame: (totalScore: number, xpEarned: number) => void;
  onOpenShareCard: (
    customText: string,
    scoreLabel: string,
    grid: string,
    xpEarned: number
  ) => void;
}

type Beat = 'party_setup' | 'reveal' | 'input' | 'checking' | 'result' | 'summary';
type GameMode = 'daily' | 'packs' | 'party';

const CONFETTI_PIECES = Array.from({ length: 40 }, (_, i) => {
  const angle = (i / 40) * Math.PI * 2 + ((i % 3) - 1) * 0.14;
  const dist = 170 + (i % 5) * 90;
  const shape = i % 3 === 0 ? 'rect' : i % 3 === 1 ? 'circle' : 'diamond';
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * (dist * 0.72) - 45 + (i % 4) * 28,
    rotate: (i % 2 === 0 ? 1 : -1) * (240 + i * 24),
    size: shape === 'rect' ? 'h-3 w-1.5' : shape === 'diamond' ? 'h-2.5 w-2.5 rotate-45' : 'h-2.5 w-2.5 rounded-full',
    delay: (i % 6) * 0.025,
    color:
      i % 6 === 0
        ? '#FFD60A' // gold
        : i % 6 === 1
          ? '#0071E3' // apple blue
          : i % 6 === 2
            ? '#BF5AF2' // violet
            : i % 6 === 3
              ? '#30D158' // emerald
              : i % 6 === 4
                ? '#64D2FF' // diamond cyan
                : '#FF9F0A', // amber gold
  };
});

const DEPTH_PARTICLES = [
  { id: 0, left: '20%', delay: 0, dur: 4.2, size: 'h-1.5 w-1.5' },
  { id: 1, left: '58%', delay: 1.1, dur: 5.0, size: 'h-2 w-2' },
  { id: 2, left: '38%', delay: 2.2, dur: 3.8, size: 'h-1.5 w-1.5' },
  { id: 3, left: '74%', delay: 3.0, dur: 5.4, size: 'h-1.5 w-1.5' },
  { id: 4, left: '48%', delay: 0.6, dur: 4.6, size: 'h-1 w-1' },
  { id: 5, left: '28%', delay: 2.9, dur: 4.9, size: 'h-2 w-2' },
  { id: 6, left: '66%', delay: 1.8, dur: 4.1, size: 'h-1 w-1' },
];

function getTierStageStyle(score: number): {
  cardClass: string;
  glowStyle: string;
  numberClass: string;
} {
  if (score >= 100) {
    return {
      cardClass:
        'border-[#FFD60A]/60 dark:border-[#FFD60A]/70 bg-gradient-to-br from-[#0071E3]/[0.14] via-[#BF5AF2]/[0.14] to-[#FFD60A]/[0.18] shadow-[0_12px_40px_rgba(191,90,242,0.22)]',
      glowStyle:
        'radial-gradient(circle at 82% 45%, rgba(255,214,10,0.42), rgba(191,90,242,0.28) 38%, rgba(0,113,227,0.16) 64%, transparent 80%)',
      numberClass:
        'bg-gradient-to-br from-[#0071E3] via-[#BF5AF2] to-[#F5A623] bg-clip-text text-transparent',
    };
  }
  if (score >= 90) {
    return {
      cardClass:
        'border-[#FF9F0A]/55 bg-gradient-to-br from-[#FFD60A]/[0.18] via-[#FF9F0A]/[0.12] to-[#FFFFFF] dark:to-[#1C1C1E] shadow-[0_10px_32px_rgba(255,159,10,0.2)]',
      glowStyle:
        'radial-gradient(circle at 82% 45%, rgba(255,214,10,0.42), rgba(255,159,10,0.18) 50%, transparent 78%)',
      numberClass: 'text-[#C96B00] dark:text-[#FFD60A]',
    };
  }
  if (score >= 70) {
    return {
      cardClass:
        'border-[#BF5AF2]/50 bg-gradient-to-br from-[#BF5AF2]/[0.15] via-[#5E5CE6]/[0.1] to-[#FFFFFF] dark:to-[#1C1C1E] shadow-[0_10px_28px_rgba(191,90,242,0.18)]',
      glowStyle:
        'radial-gradient(circle at 82% 45%, rgba(191,90,242,0.36), rgba(94,92,230,0.16) 50%, transparent 78%)',
      numberClass: 'text-[#8944AB] dark:text-[#BF5AF2]',
    };
  }
  if (score >= 50) {
    return {
      cardClass:
        'border-[#30D158]/45 bg-gradient-to-br from-[#30D158]/[0.14] via-[#34C759]/[0.06] to-[#FFFFFF] dark:to-[#1C1C1E] shadow-[0_8px_24px_rgba(48,209,88,0.16)]',
      glowStyle:
        'radial-gradient(circle at 82% 45%, rgba(48,209,88,0.32), transparent 72%)',
      numberClass: 'text-[#248A3D] dark:text-[#30D158]',
    };
  }
  if (score >= 30) {
    return {
      cardClass:
        'border-[#0071E3]/40 bg-gradient-to-br from-[#0071E3]/[0.12] via-[#64D2FF]/[0.06] to-[#FFFFFF] dark:to-[#1C1C1E] shadow-[0_8px_24px_rgba(0,113,227,0.15)]',
      glowStyle:
        'radial-gradient(circle at 82% 45%, rgba(0,113,227,0.28), transparent 72%)',
      numberClass: 'text-[#0071E3] dark:text-[#0A84FF]',
    };
  }
  return {
    cardClass:
      'border-black/[0.1] dark:border-white/[0.14] bg-gradient-to-br from-slate-200/60 via-slate-100/50 to-white dark:from-white/[0.08] dark:via-white/[0.04] dark:to-[#1C1C1E]',
    glowStyle:
      'radial-gradient(circle at 82% 45%, rgba(142,142,147,0.22), transparent 72%)',
    numberClass: 'text-[#48484A] dark:text-[#D1D1D6]',
  };
}

const DEFAULT_PLAYERS = ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'];

export function CambrillionGame({
  activeSubject,
  allSubjectsMix,
  scopeLabel,
  bestScore,
  initialPackId,
  packRequestId,
  onCompleteGame,
  onOpenShareCard,
}: CambrillionGameProps) {
  const [mode, setMode] = useState<GameMode>(() => (initialPackId ? 'packs' : 'daily'));
  const [runNonce, setRunNonce] = useState(0);
  const [muted, setMuted] = useState<boolean>(() => cambrillionSynth.isMuted());

  const topicPacks: TopicPack[] = useMemo(
    () => CAIE_DOMAIN_ADAPTER.getTopicPacks(activeSubject, allSubjectsMix),
    [activeSubject, allSubjectsMix]
  );
  const [selectedPackId, setSelectedPackId] = useState<string>(
    () => initialPackId || (topicPacks[0]?.id ?? '')
  );

  useEffect(() => {
    if (initialPackId) {
      setMode('packs');
      setSelectedPackId(initialPackId);
    }
  }, [initialPackId, packRequestId]);

  useEffect(() => {
    if (!topicPacks.some((p) => p.id === selectedPackId)) {
      setSelectedPackId(topicPacks[0]?.id ?? '');
    }
  }, [topicPacks, selectedPackId]);

  const activePack = useMemo(
    () => topicPacks.find((p) => p.id === selectedPackId) ?? topicPacks[0],
    [topicPacks, selectedPackId]
  );

  // Party Mode state (2–6 local players)
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(DEFAULT_PLAYERS);
  const [partyResults, setPartyResults] = useState<CambrillionRoundResult[][]>(() =>
    Array.from({ length: 6 }, () => [])
  );
  const [playerTurn, setPlayerTurn] = useState(0);

  const seedDate = useMemo(() => getTodaySeed(), []);

  const deck = useMemo(() => {
    if (mode === 'packs' && activePack) {
      return pickTopicPackRun(CAIE_DOMAIN_ADAPTER.prompts, activePack.promptIds, runNonce);
    }
    return pickDailyCambrillionRun(
      CAIE_DOMAIN_ADAPTER.prompts,
      activeSubject,
      allSubjectsMix,
      seedDate,
      runNonce
    );
  }, [mode, activePack, activeSubject, allSubjectsMix, seedDate, runNonce]);

  const [qIndex, setQIndex] = useState(0);
  const [beat, setBeat] = useState<Beat>('reveal');
  const [answerInput, setAnswerInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(QUESTION_TIME_LIMIT_SEC * 1000);
  const [isShaking, setIsShaking] = useState(false);

  const [results, setResults] = useState<CambrillionRoundResult[]>([]);
  const [currentResult, setCurrentResult] = useState<CambrillionRoundResult | null>(null);
  const [tickerScore, setTickerScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [autoAdvancePct, setAutoAdvancePct] = useState(0);
  const [badgePopKey, setBadgePopKey] = useState(0);
  const [depthPulseKey, setDepthPulseKey] = useState(0);
  const [showSoundTested, setShowSoundTested] = useState(false);
  const soundToastRef = useRef<number | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerStartRef = useRef<number>(0);
  const deadlineRef = useRef<number>(0);
  const rafTimerRef = useRef<number | null>(null);
  const rafTickerRef = useRef<number | null>(null);
  const revealTimeoutRef = useRef<number | null>(null);
  const autoAdvanceIntervalRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const lastCountdownSecRef = useRef<number>(QUESTION_TIME_LIMIT_SEC);
  const lastChimedTierRef = useRef<number>(0);

  const triggerShake = useCallback(() => {
    setIsShaking(true);
    if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
    shakeTimeoutRef.current = window.setTimeout(() => setIsShaking(false), 420);
  }, []);

  const clearAllTimers = useCallback(() => {
    if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    if (rafTickerRef.current) cancelAnimationFrame(rafTickerRef.current);
    if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
    if (autoAdvanceIntervalRef.current) window.clearInterval(autoAdvanceIntervalRef.current);
    if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
    rafTimerRef.current = null;
    rafTickerRef.current = null;
    revealTimeoutRef.current = null;
    autoAdvanceIntervalRef.current = null;
    shakeTimeoutRef.current = null;
  }, []);

  const activePlayerScore =
    mode === 'party'
      ? (partyResults[playerTurn] ?? []).reduce((sum, r) => sum + r.score, 0)
      : results.reduce((sum, r) => sum + r.score, 0);

  const liveDepthScore =
    beat === 'result' && currentResult?.valid
      ? activePlayerScore - currentResult.score + tickerScore
      : activePlayerScore;
  const depthPct = Math.min(100, (liveDepthScore / MAX_SCORE) * 100);

  const resetToRun = useCallback(
    (nextMode: GameMode) => {
      clearAllTimers();
      setQIndex(0);
      setPlayerTurn(0);
      setAnswerInput('');
      setInputError(null);
      setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
      setResults([]);
      setPartyResults(Array.from({ length: 6 }, () => []));
      setCurrentResult(null);
      setTickerScore(0);
      setShowConfetti(false);
      setAutoAdvancePct(0);
      completedRef.current = false;
      setBeat(nextMode === 'party' ? 'party_setup' : 'reveal');
    },
    [clearAllTimers]
  );

  // Reset run on subject / All-mix / mode / pack / replay change
  useEffect(() => {
    resetToRun(mode);
  }, [activeSubject, allSubjectsMix, mode, selectedPackId, runNonce, resetToRun]);

  useEffect(
    () => () => {
      clearAllTimers();
      if (soundToastRef.current) window.clearTimeout(soundToastRef.current);
    },
    [clearAllTimers]
  );

  const handleToggleMute = () => {
    const nextMuted = cambrillionSynth.toggleMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      setShowSoundTested(true);
      if (soundToastRef.current) window.clearTimeout(soundToastRef.current);
      soundToastRef.current = window.setTimeout(() => setShowSoundTested(false), 1800);
    } else {
      setShowSoundTested(false);
    }
  };

  // Animate 0 -> target score roll-up + harmonic synth chimes + badge pop
  const startScoreTicker = useCallback((target: number) => {
    if (rafTickerRef.current) cancelAnimationFrame(rafTickerRef.current);
    setTickerScore(0);
    lastChimedTierRef.current = 0;
    if (target <= 0) return;

    const start = performance.now();
    const duration = target === 100 ? 1050 : 760;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = t >= 1 ? target : Math.round(eased * target);
      setTickerScore(val);

      const stepTier = Math.floor(val / 10) * 10;
      if (stepTier > lastChimedTierRef.current && stepTier <= target) {
        lastChimedTierRef.current = stepTier;
        cambrillionSynth.playRollupChime(stepTier);
        setBadgePopKey((k) => k + 1);
      }

      if (t < 1) {
        rafTickerRef.current = requestAnimationFrame(tick);
      } else {
        setDepthPulseKey((k) => k + 1);
        if (target >= 100) {
          setShowConfetti(true);
          cambrillionSynth.playCambrillionFanfare();
        } else if (target >= 80) {
          setShowConfetti(true);
          cambrillionSynth.playHighTierBurst();
        }
      }
    };
    rafTickerRef.current = requestAnimationFrame(tick);
  }, []);

  const finalizeRound = useCallback(
    (outcome: CambrillionRoundResult) => {
      setCurrentResult(outcome);
      if (mode === 'party') {
        setPartyResults((prev) =>
          prev.map((arr, idx) => (idx === playerTurn ? [...arr, outcome] : arr))
        );
      } else {
        setResults((prev) => [...prev, outcome]);
      }
      setBeat('result');
      setAutoAdvancePct(0);
      setShowConfetti(false);

      if (outcome.valid && outcome.score > 0) {
        startScoreTicker(outcome.score);
      } else {
        setTickerScore(0);
        triggerShake();
        cambrillionSynth.playInvalidThud();
      }
    },
    [mode, playerTurn, startScoreTicker, triggerShake]
  );

  // Beat 1: 1.2s suspense reveal before input unlocks
  useEffect(() => {
    if (beat !== 'reveal') return;
    setAnswerInput('');
    setInputError(null);
    setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
    lastCountdownSecRef.current = QUESTION_TIME_LIMIT_SEC;
    setCurrentResult(null);
    setTickerScore(0);
    setShowConfetti(false);

    revealTimeoutRef.current = window.setTimeout(() => {
      setBeat('input');
    }, REVEAL_DURATION_MS);

    return () => {
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
    };
  }, [beat, qIndex, playerTurn, runNonce]);

  const currentPrompt = deck[qIndex];

  // Beat 2: 25.0s pressure-cooker countdown + autoFocus + final-5s synth tick
  useEffect(() => {
    if (beat !== 'input' || !currentPrompt) return;
    requestAnimationFrame(() => inputRef.current?.focus());

    timerStartRef.current = performance.now();
    deadlineRef.current = timerStartRef.current + QUESTION_TIME_LIMIT_SEC * 1000;

    const tick = (now: number) => {
      const rem = Math.max(0, deadlineRef.current - now);
      setTimeLeftMs(rem);

      const secCeil = Math.ceil(rem / 1000);
      if (secCeil <= 5 && secCeil >= 1 && secCeil < lastCountdownSecRef.current) {
        lastCountdownSecRef.current = secCeil;
        cambrillionSynth.playCountdownTick(secCeil <= 2);
      }

      if (rem <= 0) {
        finalizeRound({
          questionIndex: qIndex,
          prompt: currentPrompt,
          userAnswer: '(Time Expired)',
          canonical: 'Time Expired',
          score: 0,
          valid: false,
          reason: 'timeout',
          note: 'The 25-second clock hit zero before an answer was locked in.',
          missedPull: getMissedCambrillionPull(currentPrompt),
          learningTrio: getThreeLearningAnswers(currentPrompt),
        });
        return;
      }
      rafTimerRef.current = requestAnimationFrame(tick);
    };
    rafTimerRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    };
  }, [beat, qIndex, playerTurn, currentPrompt, finalizeRound]);

  const advanceQuestion = useCallback(() => {
    clearAllTimers();
    if (mode === 'party') {
      const nextTurn = playerTurn + 1;
      if (nextTurn < playerCount) {
        setPlayerTurn(nextTurn);
        setBeat('reveal');
        return;
      }
      if (qIndex + 1 >= TOTAL_QUESTIONS) {
        setBeat('summary');
        if (!completedRef.current) {
          completedRef.current = true;
          const topScore = Math.max(
            ...partyResults.slice(0, playerCount).map((list) =>
              list.reduce((s, r) => s + r.score, 0)
            )
          );
          onCompleteGame(topScore, Math.max(20, Math.round(topScore * 0.4)));
        }
        return;
      }
      setPlayerTurn(0);
      setQIndex((prev) => prev + 1);
      setBeat('reveal');
      return;
    }

    if (qIndex + 1 >= TOTAL_QUESTIONS) {
      setBeat('summary');
      if (!completedRef.current) {
        completedRef.current = true;
        const total = results.reduce((sum, r) => sum + r.score, 0);
        onCompleteGame(total, Math.max(20, Math.round(total * 0.4)));
      }
    } else {
      setQIndex((prev) => prev + 1);
      setBeat('reveal');
    }
  }, [clearAllTimers, mode, onCompleteGame, partyResults, playerCount, playerTurn, qIndex, results]);

  // Beat 4: 3.5s auto-advance progress bar + Spacebar instant skip
  useEffect(() => {
    if (beat !== 'result') return;
    const start = Date.now();
    autoAdvanceIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / AUTO_ADVANCE_MS) * 100);
      setAutoAdvancePct(pct);
      if (elapsed >= AUTO_ADVANCE_MS) {
        advanceQuestion();
      }
    }, 50);

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        advanceQuestion();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      if (autoAdvanceIntervalRef.current) window.clearInterval(autoAdvanceIntervalRef.current);
      window.removeEventListener('keydown', handleKey);
    };
  }, [beat, advanceQuestion]);

  // Beat 3: Submit -> 0.4s "Checking Syllabus Rarity..." -> local dict -> AI cache -> Gemini API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (beat !== 'input' || !currentPrompt) return;

    cambrillionSynth.unlock();

    const guard = isAllowedCambrillionInput(answerInput);
    if (!guard.ok) {
      setInputError(guard.message || 'Enter a valid syllabus answer.');
      triggerShake();
      cambrillionSynth.playInvalidThud();
      return;
    }

    if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    setInputError(null);
    setBeat('checking');

    const submitted = answerInput.trim();
    const pausePromise = new Promise((res) => window.setTimeout(res, 400));

    // 1. Local pre-verified dictionary (1,048+ entries)
    const localHit = matchCambrillionEntry(currentPrompt, submitted);
    if (localHit) {
      await pausePromise;
      finalizeRound({
        questionIndex: qIndex,
        prompt: currentPrompt,
        userAnswer: submitted,
        canonical: localHit.answer,
        score: localHit.score,
        valid: true,
        reason: 'matched_local',
        note: localHit.note,
        missedPull: getMissedCambrillionPull(currentPrompt, localHit.answer),
        learningTrio: getThreeLearningAnswers(currentPrompt),
      });
      return;
    }

    // 2. Client localStorage AI cache
    const cached = getCachedAiVerdict(currentPrompt.subject, currentPrompt.id, submitted);
    if (cached) {
      await pausePromise;
      finalizeRound({
        questionIndex: qIndex,
        prompt: currentPrompt,
        userAnswer: submitted,
        canonical: cached.canonical || submitted,
        score: cached.valid ? cached.score : 0,
        valid: cached.valid,
        reason: cached.valid ? 'matched_ai' : 'invalid',
        note: cached.note,
        missedPull: getMissedCambrillionPull(currentPrompt, cached.canonical || submitted),
        learningTrio: getThreeLearningAnswers(currentPrompt),
      });
      return;
    }

    // 3. Live Gemini validator endpoint (3.5s timeout keeps Krillion tempo snappy)
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3500);
    try {
      const [res] = await Promise.all([
        fetch('/api/validate-cambrillion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            subjectCode: currentPrompt.subject,
            promptText: currentPrompt.prompt,
            answer: submitted,
          }),
        }),
        pausePromise,
      ]);

      if (res.ok) {
        const data = await res.json();
        const verdict = data?.verdict;
        if (verdict) {
          setCachedAiVerdict(currentPrompt.subject, currentPrompt.id, submitted, {
            valid: Boolean(verdict.valid),
            canonical: verdict.canonical || submitted,
            recallPct: verdict.recallPct,
            score: verdict.valid ? verdict.score : 0,
            note: verdict.note || '',
          });

          if (verdict.valid && verdict.score >= 10) {
            finalizeRound({
              questionIndex: qIndex,
              prompt: currentPrompt,
              userAnswer: submitted,
              canonical: verdict.canonical || submitted,
              score: verdict.score,
              valid: true,
              reason: 'matched_ai',
              note: verdict.note || 'Verified as valid on the CAIE syllabus.',
              missedPull: getMissedCambrillionPull(currentPrompt, verdict.canonical || submitted),
              learningTrio: getThreeLearningAnswers(currentPrompt),
            });
            return;
          }
          finalizeRound({
            questionIndex: qIndex,
            prompt: currentPrompt,
            userAnswer: submitted,
            canonical: submitted,
            score: 0,
            valid: false,
            reason: 'invalid',
            note: verdict.note || `Not on the ${currentPrompt.subject} syllabus for this prompt.`,
            missedPull: getMissedCambrillionPull(currentPrompt),
            learningTrio: getThreeLearningAnswers(currentPrompt),
          });
          return;
        }
      }
    } catch {
      await pausePromise;
    } finally {
      window.clearTimeout(timeoutId);
    }

    // Honest offline fallback
    finalizeRound({
      questionIndex: qIndex,
      prompt: currentPrompt,
      userAnswer: submitted,
      canonical: submitted,
      score: 0,
      valid: false,
      reason: 'invalid',
      note: `Not recognised on the ${currentPrompt.subject} syllabus for this prompt.`,
      missedPull: getMissedCambrillionPull(currentPrompt),
      learningTrio: getThreeLearningAnswers(currentPrompt),
    });
  };

  const handlePlayAgain = () => {
    setRunNonce((n) => n + 1);
  };

  const handleShareSolo = () => {
    const dateLabel = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    });
    const label = mode === 'packs' && activePack ? activePack.label : scopeLabel;
    const card = buildCambrillionShareCard({
      scopeLabel: label,
      dateLabel,
      results,
    });
    const xpEarned = Math.max(20, Math.round(card.totalScore * 0.4));
    onOpenShareCard(
      card.text,
      `${card.totalScore} / ${MAX_SCORE}`,
      card.grid,
      xpEarned
    );
  };

  const handleShareParty = (standings: PartyStanding[]) => {
    const text = buildPartyShareCard({ scopeLabel, standings });
    const top = [...standings].sort((a, b) => b.score - a.score)[0];
    const grid = (top?.results ?? []).map((r) => mapScoreToTier(r.score).emoji).join('');
    onOpenShareCard(
      text,
      `${top?.score ?? 0} / ${MAX_SCORE}`,
      grid,
      Math.max(20, Math.round((top?.score ?? 0) * 0.4))
    );
  };

  const modeBar = (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/[0.06] dark:border-white/[0.08] mb-5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center rounded-full bg-black/[0.045] dark:bg-white/[0.08] p-0.5 text-[11.5px] font-semibold">
          {(
            [
              { id: 'daily', label: 'Daily', shortLabel: 'Daily', icon: Calendar },
              { id: 'packs', label: 'Topic Packs', shortLabel: 'Packs', icon: Layers },
              { id: 'party', label: 'Party (2–6)', shortLabel: 'Party', icon: Users },
            ] as const
          ).map(({ id, label, shortLabel, icon: Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 rounded-full transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showSoundTested && (
            <span className="sm:hidden text-[11px] font-semibold text-[#0071E3] dark:text-[#0A84FF] whitespace-nowrap">
              Sound on
            </span>
          )}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'Enable & test sound effects' : 'Mute sound effects'}
            className="sm:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14] transition-colors shrink-0"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-[#8E8E93]" /> : <Volume2 className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {mode === 'packs' && activePack && (
          <select
            aria-label="Select Cambrillion topic pack"
            value={selectedPackId}
            onChange={(e) => setSelectedPackId(e.target.value)}
            className="w-full sm:w-auto h-8 rounded-full bg-black/[0.045] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] px-3 text-[11.5px] font-medium text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
          >
            {topicPacks.map((pack) => (
              <option key={pack.id} value={pack.id} className="bg-white dark:bg-[#1C1C1E]">
                {pack.label}
              </option>
            ))}
          </select>
        )}

        <div className="hidden sm:flex items-center gap-2">
          {showSoundTested && (
            <motion.span
              initial={{ opacity: 0, x: 4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="text-[11px] font-semibold text-[#0071E3] dark:text-[#0A84FF] whitespace-nowrap"
            >
              Test Sound ✓
            </motion.span>
          )}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'Enable & test sound effects' : 'Mute sound effects'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.045] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-white hover:bg-black/[0.08] dark:hover:bg-white/[0.14] transition-colors shrink-0"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-[#8E8E93]" /> : <Volume2 className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />}
          </button>
        </div>
      </div>
    </div>
  );

  // Party Mode setup view
  if (beat === 'party_setup') {
    return (
      <div>
        {modeBar}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                Pass-and-Play Party Mode
              </h2>
              <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D]">
                2–6 players take turns answering the same 7 prompts. Highest total depth out of 700m wins.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.045] dark:bg-white/[0.08] px-2 py-1">
              <button
                type="button"
                aria-label="Decrease players"
                disabled={playerCount <= 2}
                onClick={() => setPlayerCount((c) => Math.max(2, c - 1))}
                className="h-7 w-7 rounded-full flex items-center justify-center bg-white dark:bg-[#2C2C2E] disabled:opacity-40 shadow-xs"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[13px] font-bold px-2 tabular-nums text-[#1D1D1F] dark:text-white">
                {playerCount} Players
              </span>
              <button
                type="button"
                aria-label="Increase players"
                disabled={playerCount >= 6}
                onClick={() => setPlayerCount((c) => Math.min(6, c + 1))}
                className="h-7 w-7 rounded-full flex items-center justify-center bg-white dark:bg-[#2C2C2E] disabled:opacity-40 shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {Array.from({ length: playerCount }, (_, idx) => (
              <label key={idx} className="block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#8E8E93] pl-1">
                  Player {idx + 1}
                </span>
                <input
                  type="text"
                  maxLength={18}
                  value={playerNames[idx]}
                  onChange={(e) =>
                    setPlayerNames((prev) =>
                      prev.map((name, i) => (i === idx ? e.target.value : name))
                    )
                  }
                  className="mt-1 w-full h-10 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] px-3 text-[13.5px] font-medium text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                />
              </label>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                cambrillionSynth.unlock();
                setPartyResults(Array.from({ length: 6 }, () => []));
                setPlayerTurn(0);
                setQIndex(0);
                completedRef.current = false;
                setBeat('reveal');
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 text-[13.5px] font-semibold text-white hover:bg-[#0077ED] transition-colors shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Start Party Dive</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Party Mode Final Podium
  if (beat === 'summary' && mode === 'party') {
    const standings: PartyStanding[] = Array.from({ length: playerCount }, (_, i) => ({
      name: playerNames[i]?.trim() || `Player ${i + 1}`,
      score: (partyResults[i] ?? []).reduce((s, r) => s + r.score, 0),
      results: partyResults[i] ?? [],
    })).sort((a, b) => b.score - a.score);
    const winner = standings[0];

    return (
      <div>
        {modeBar}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#C96B00] dark:text-[#FFD60A]">
                <Trophy className="h-4 w-4" />
                <span>Party Winner · {scopeLabel}</span>
              </div>
              <div className="font-display text-[36px] font-bold tracking-tight text-[#1D1D1F] dark:text-white leading-tight">
                {winner.name}
              </div>
              <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                {winner.score} / {MAX_SCORE} · Depth reached: {winner.score}m
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleShareParty(standings)}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 text-[13px] font-semibold text-white hover:bg-[#0077ED] transition-colors shadow-sm"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Copy #Cambrillion Score</span>
              </button>
              <button
                type="button"
                onClick={handlePlayAgain}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-4 text-[13px] font-semibold text-[#1D1D1F] dark:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Rematch</span>
              </button>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08] border-y border-black/[0.06] dark:border-white/[0.08]">
            {standings.map((p, idx) => (
              <div key={`${p.name}-${idx}`} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[16px] w-6 shrink-0">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`}
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-[14px] text-[#1D1D1F] dark:text-white truncate">
                      {p.name}
                    </div>
                    <div className="text-[12px]">
                      {p.results.map((r) => mapScoreToTier(r.score).emoji).join('')}
                    </div>
                  </div>
                </div>
                <span className="font-display text-[20px] font-bold text-[#0071E3] dark:text-[#0A84FF] tabular-nums shrink-0">
                  {p.score} / {MAX_SCORE}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Solo Daily / Topic Pack Summary screen after Question 7
  if (beat === 'summary') {
    const totalScore = results.reduce((sum, r) => sum + r.score, 0);
    const validPulls = results.filter((r) => r.valid && r.score > 0);
    const bestPull =
      validPulls.length > 0
        ? [...validPulls].sort((a, b) => b.score - a.score)[0]
        : null;
    const isPersonalBest = bestScore === null || totalScore >= bestScore;
    const xpEarned = Math.max(20, Math.round(totalScore * 0.4));

    return (
      <div>
        {modeBar}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0071E3] dark:text-[#0A84FF]">
                <Diamond className="h-3.5 w-3.5" />
                <span>
                  Dive Complete · {mode === 'packs' && activePack ? activePack.label : scopeLabel}
                </span>
              </div>
              <div className="font-display text-[44px] leading-none font-bold tracking-tight text-[#1D1D1F] dark:text-white tabular-nums">
                {totalScore}
                <span className="text-[22px] font-medium text-[#8E8E93] ml-1.5">
                  / {MAX_SCORE}
                </span>
              </div>
              <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
                Depth reached: <strong className="text-[#1D1D1F] dark:text-white">{totalScore}m</strong>
                {isPersonalBest && totalScore > 0 ? ' · New personal best!' : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleShareSolo}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 text-[13px] font-semibold text-white hover:bg-[#0077ED] transition-colors shadow-sm"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Copy #Cambrillion Score</span>
              </button>
              <button
                type="button"
                onClick={handlePlayAgain}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-4 text-[13px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-black/[0.1] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Dive Again</span>
              </button>
            </div>
          </div>

          {bestPull && (
            <div className="rounded-[16px] bg-gradient-to-r from-[#0071E3]/[0.08] via-[#5E5CE6]/[0.08] to-[#30D158]/[0.08] border border-black/[0.06] dark:border-white/[0.1] px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#A1A1A6]">
                  Best Pull
                </div>
                <div className="text-[14.5px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                  {mapScoreToTier(bestPull.score).emoji} {bestPull.canonical}
                </div>
              </div>
              <span className="font-display text-[22px] font-bold text-[#0071E3] dark:text-[#0A84FF] tabular-nums shrink-0">
                {bestPull.score} pts
              </span>
            </div>
          )}

          {/* 7-Row Visual Rarity Breakdown */}
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08] border-y border-black/[0.06] dark:border-white/[0.08]">
            {results.map((r, idx) => {
              const tier = mapScoreToTier(r.score);
              return (
                <div key={`${r.prompt.id}-${idx}`} className="py-2.5 flex items-center gap-3 text-[12.5px]">
                  <span className="font-mono text-[11px] text-[#8E8E93] w-5 shrink-0 tabular-nums">
                    Q{idx + 1}
                  </span>
                  <span className="text-[14px] shrink-0" aria-hidden="true">
                    {tier.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-[#1D1D1F] dark:text-white truncate">
                      {r.valid ? r.canonical : r.reason === 'timeout' ? 'Time Expired' : r.userAnswer}
                    </div>
                    <div className="text-[11px] text-[#8E8E93] truncate">
                      {r.prompt.subject} · {r.prompt.category}
                    </div>
                  </div>
                  <div className="hidden sm:block w-28 h-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] overflow-hidden shrink-0">
                    <div
                      className={`h-full rounded-full ${tier.barClass}`}
                      style={{ width: `${Math.max(r.score > 0 ? 10 : 0, r.score)}%` }}
                    />
                  </div>
                  <span className={`font-mono text-[12.5px] font-bold tabular-nums w-14 text-right shrink-0 ${tier.textClass}`}>
                    {r.score} pts
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums">
            <span>
              Earned <strong className="text-[#0071E3] dark:text-[#0A84FF]">+{xpEarned} XP</strong> ·{' '}
              {mode === 'daily' ? `Seed ${seedDate}` : 'Unlimited Topic Pack'}
            </span>
            <span>{results.map((r) => mapScoreToTier(r.score).emoji).join('')}</span>
          </div>
        </div>
      </div>
    );
  }

  if (!currentPrompt) return null;

  const subjectShort = `${currentPrompt.subject} ${SUBJECTS[currentPrompt.subject].shortName.toUpperCase()}`;
  const secondsLeft = timeLeftMs / 1000;
  const timerPct = Math.max(0, Math.min(100, (timeLeftMs / (QUESTION_TIME_LIMIT_SEC * 1000)) * 100));
  const timerUrgent = beat === 'input' && secondsLeft < 7.0;
  const activeTier = mapScoreToTier(currentResult?.valid ? tickerScore : 0);
  const finalTier = currentResult ? mapScoreToTier(currentResult.score) : activeTier;
  const activePlayerName = playerNames[playerTurn]?.trim() || `Player ${playerTurn + 1}`;
  const isFinalTurnOfRun =
    qIndex + 1 >= TOTAL_QUESTIONS && (mode !== 'party' || playerTurn + 1 >= playerCount);

  return (
    <div>
      {modeBar}

      {/* Compact live scoreboard strip during Party Mode */}
      {mode === 'party' && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-3 py-2 rounded-[14px] bg-[#0071E3]/[0.06] dark:bg-[#0A84FF]/[0.12]">
          <span className="text-[11.5px] font-bold text-[#0071E3] dark:text-[#64D2FF] uppercase tracking-[0.04em]">
            Turn: {activePlayerName}
          </span>
          <div className="flex flex-wrap items-center gap-3 text-[11.5px] tabular-nums">
            {Array.from({ length: playerCount }, (_, idx) => {
              const sc = (partyResults[idx] ?? []).reduce((s, r) => s + r.score, 0);
              return (
                <span
                  key={idx}
                  className={
                    idx === playerTurn
                      ? 'font-bold text-[#1D1D1F] dark:text-white'
                      : 'text-[#6E6E73] dark:text-[#98989D]'
                  }
                >
                  {playerNames[idx]?.trim() || `P${idx + 1}`}: <span className="font-mono">{sc}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[1fr_82px] gap-5 items-stretch min-h-[228px]">
        {/* Main Apple Arcade Stage */}
        <div className="flex flex-col justify-between gap-5 min-w-0">
          {/* Top Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[12px] tabular-nums">
              <span className="font-mono font-bold tracking-[0.04em] text-[#1D1D1F] dark:text-white">
                QUESTION {qIndex + 1} OF {TOTAL_QUESTIONS}
              </span>
              <span className="rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#0071E3] dark:text-[#0A84FF]">
                {allSubjectsMix ? `${subjectShort} · MIX` : subjectShort}
              </span>
              <span className="hidden sm:inline text-[11.5px] text-[#8E8E93]">
                {currentPrompt.category}
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 font-mono text-[14px] font-bold tabular-nums transition-colors ${
                timerUrgent
                  ? 'text-[#FF3B30] dark:text-[#FF453A] animate-pulse'
                  : 'text-[#1D1D1F] dark:text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{secondsLeft.toFixed(1)}s</span>
            </div>
          </div>

          {/* 25.0s Live Pressure-Cooker Bar */}
          <div className="h-1.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.1] overflow-hidden -mt-2">
            <div
              className={`h-full rounded-full transition-colors duration-200 ${
                timerUrgent
                  ? 'bg-gradient-to-r from-[#FF9F0A] to-[#FF3B30]'
                  : 'bg-[#0071E3] dark:bg-[#0A84FF]'
              }`}
              style={{ width: `${beat === 'reveal' ? 100 : beat === 'result' ? 0 : timerPct}%` }}
            />
          </div>

          {/* Prompt Headline */}
          <motion.div
            key={`${currentPrompt.id}-${playerTurn}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-1.5 py-1"
          >
            <h2 className="font-display text-[22px] sm:text-[26px] leading-[1.2] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
              {currentPrompt.prompt}
            </h2>
            {beat === 'reveal' && (
              <p className="text-[12.5px] font-medium text-[#0071E3] dark:text-[#0A84FF]">
                {mode === 'party'
                  ? `Pass device to ${activePlayerName} — input unlocks shortly...`
                  : 'Read carefully — input unlocks in a moment...'}
              </p>
            )}
          </motion.div>

          {/* Single Input (Beat 1 locked / Beat 2 live / Beat 3 checking) */}
          <motion.form
            onSubmit={handleSubmit}
            animate={isShaking ? { x: [-14, 14, -10, 10, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.44 }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              aria-label="Enter a valid syllabus answer"
              value={answerInput}
              disabled={beat !== 'input'}
              autoFocus={beat === 'input'}
              onChange={(e) => {
                setAnswerInput(e.target.value);
                if (inputError) setInputError(null);
              }}
              placeholder={
                beat === 'reveal'
                  ? 'Preparing input...'
                  : 'Type the rarest valid answer...'
              }
              className={`w-full sm:flex-1 h-12 shrink-0 rounded-full bg-black/[0.04] dark:bg-white/[0.08] px-5 text-[15px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none disabled:opacity-60 transition-all ${
                isShaking || timerUrgent
                  ? 'border-2 border-[#FF3B30] dark:border-[#FF453A] ring-4 ring-[#FF3B30]/25 animate-pulse'
                  : 'border border-black/[0.08] dark:border-white/[0.12] focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]'
              }`}
            />

            {beat === 'checking' ? (
              <button
                type="button"
                disabled
                className="h-12 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 text-[12.5px] font-semibold text-white inline-flex items-center justify-center gap-2 animate-pulse whitespace-nowrap"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Checking Syllabus Rarity...</span>
              </button>
            ) : beat === 'result' ? (
              <button
                type="button"
                onClick={advanceQuestion}
                className="h-12 rounded-full bg-[#1D1D1F] dark:bg-white px-6 text-[13.5px] font-semibold text-white dark:text-[#1D1D1F] inline-flex items-center justify-center gap-1.5 hover:opacity-90 whitespace-nowrap"
              >
                <span>{isFinalTurnOfRun ? 'Final Score' : 'Next'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={beat !== 'input' || !answerInput.trim()}
                onClick={() => cambrillionSynth.unlock()}
                className="h-12 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 text-[13.5px] font-semibold text-white hover:bg-[#0077ED] disabled:opacity-45 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4" />
                <span>Lock In</span>
              </button>
            )}
          </motion.form>

          {inputError && beat === 'input' && (
            <p className="text-[12px] font-medium text-[#FF3B30] dark:text-[#FF453A] -mt-2 pl-2">
              {inputError}
            </p>
          )}

          {/* Beat 3: Dramatic Rarity Roll-Up Explosion OR Invalid Red Shake Card */}
          <AnimatePresence mode="wait">
            {beat === 'result' && currentResult && (() => {
              const stageStyle = getTierStageStyle(currentResult.valid ? tickerScore : 0);
              return (
                <motion.div
                  key={`reveal-${qIndex}-${playerTurn}`}
                  initial={
                    currentResult.valid
                      ? { opacity: 0, scale: 0.6 }
                      : { opacity: 0, scale: 0.96, x: 0 }
                  }
                  animate={
                    currentResult.valid
                      ? { opacity: 1, scale: [0.6, 1.07, 1] }
                      : {
                          opacity: 1,
                          scale: 1,
                          x: [-14, 14, -10, 10, -5, 5, 0],
                        }
                  }
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={
                    currentResult.valid
                      ? { duration: 0.48, times: [0, 0.58, 1], ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.44 }
                  }
                  className={`relative rounded-[22px] p-5 border space-y-4 overflow-hidden transition-colors duration-200 ${
                    currentResult.valid
                      ? stageStyle.cardClass
                      : 'border-2 border-[#FF3B30] dark:border-[#FF453A] ring-4 ring-[#FF3B30]/20 bg-[#FF3B30]/[0.06] dark:bg-[#FF453A]/[0.1]'
                  }`}
                >
                  {/* Animated radial glow aura behind rolling score */}
                  {currentResult.valid && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.55, 1, 0.72], scale: [0.92, 1.08, 1] }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0"
                      style={{ background: stageStyle.glowStyle }}
                    />
                  )}

                  {currentResult.valid ? (
                    <>
                      <div className="flex items-center justify-between gap-4 relative z-10">
                        <div className="space-y-1.5 min-w-0">
                          <motion.span
                            key={badgePopKey}
                            initial={{ scale: 0.72 }}
                            animate={{ scale: [0.72, 1.16, 1] }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] font-bold tracking-[0.04em] transition-colors duration-150 ${
                              tickerScore === currentResult.score ? finalTier.badgeClass : activeTier.badgeClass
                            }`}
                          >
                            <span>{tickerScore === currentResult.score ? finalTier.emoji : activeTier.emoji}</span>
                            <span>{tickerScore === currentResult.score ? finalTier.label : activeTier.label}</span>
                          </motion.span>
                          <div className="font-display text-[18px] font-bold text-[#1D1D1F] dark:text-white truncate">
                            {currentResult.canonical}
                          </div>
                          <p className="text-[12.5px] text-[#6E6E73] dark:text-[#A1A1A6]">
                            {finalTier.tagline} {currentResult.note ? `— ${currentResult.note}` : ''}
                          </p>
                        </div>

                        <motion.div
                          key={`score-${badgePopKey}`}
                          initial={{ scale: 0.85 }}
                          animate={{ scale: tickerScore === currentResult.score ? [0.85, 1.18, 1] : 1 }}
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                          className="text-right shrink-0 tabular-nums"
                        >
                          <div className={`font-display text-6xl leading-none font-bold tracking-tight ${stageStyle.numberClass}`}>
                            {tickerScore}
                          </div>
                          <div className="text-[11px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] mt-1">
                            pts depth
                          </div>
                        </motion.div>
                      </div>

                      {/* 10–100 Rarity Meter */}
                      <div className="h-3 w-full rounded-full bg-black/[0.08] dark:bg-white/[0.12] overflow-hidden relative z-10">
                        <div
                          className={`h-full rounded-full transition-all duration-150 ${activeTier.barClass}`}
                          style={{ width: `${Math.max(8, tickerScore)}%` }}
                        />
                      </div>

                      {/* 100 pt Missed Opportunity or Maximum Depth */}
                      <div className="pt-2.5 border-t border-black/[0.06] dark:border-white/[0.1] flex items-center justify-between gap-2 text-[12px] relative z-10">
                        {currentResult.missedPull && currentResult.score < 100 ? (
                          <span className="text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                            💎 <strong className="text-[#1D1D1F] dark:text-white">100 pt Missed Opportunity:</strong>{' '}
                            <span className="font-mono font-semibold text-[#0071E3] dark:text-[#64D2FF]">
                              {currentResult.missedPull.answer}
                            </span>
                          </span>
                        ) : (
                          <span className="font-semibold bg-gradient-to-r from-[#0071E3] via-[#BF5AF2] to-[#F5A623] bg-clip-text text-transparent truncate">
                            💎 Maximum depth reached — 1 in a Cambrillion!
                          </span>
                        )}
                        <span className="text-[11px] text-[#8E8E93] shrink-0 hidden sm:inline">
                          Space: next
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3.5 relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <XCircle className="h-5 w-5 text-[#FF3B30] dark:text-[#FF453A] shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <div className="text-[14.5px] font-bold text-[#FF3B30] dark:text-[#FF453A]">
                              {currentResult.reason === 'timeout'
                                ? 'Time Expired — 0 pts'
                                : `Not on the ${currentPrompt.subject} syllabus — 0 pts`}
                            </div>
                            <p className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                              {currentResult.note}
                            </p>
                          </div>
                        </div>
                        <span className="font-display text-5xl font-bold text-[#FF3B30] dark:text-[#FF453A] leading-none tabular-nums shrink-0">
                          0
                        </span>
                      </div>

                      {/* 3 Learning Valid Answers: Common -> Rare -> 100 pts */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                        {currentResult.learningTrio.map((item) => {
                          const t = mapScoreToTier(item.score);
                          return (
                            <div
                              key={item.answer}
                              className="rounded-[12px] bg-white dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.1] px-3 py-2"
                            >
                              <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold tabular-nums">
                                <span className={t.textClass}>{t.emoji} {t.label}</span>
                                <span className="font-mono text-[#1D1D1F] dark:text-white">{item.score}</span>
                              </div>
                              <div className="mt-0.5 text-[12px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                                {item.answer}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Beat 4: 3.5s Auto-Advance Progress Line */}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-black/[0.05] dark:bg-white/[0.08]">
                    <div
                      className={`h-full transition-all duration-75 ${
                        currentResult.valid ? 'bg-[#0071E3] dark:bg-[#0A84FF]' : 'bg-[#FF3B30]'
                      }`}
                      style={{ width: `${autoAdvancePct}%` }}
                    />
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Vertical Syllabus Depth Meter (0m -> 700m) with glowing trail rings & rising bubbles */}
        <aside
          aria-label="Syllabus depth meter"
          className="hidden md:flex relative flex-col items-center justify-between rounded-[18px] bg-[#F5F5F7] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08] py-3 px-2 select-none overflow-hidden"
        >
          {/* Rising translucent depth bubbles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {DEPTH_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                animate={{ y: ['115%', '-15%'], opacity: [0, 0.7, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: p.dur,
                  delay: p.delay,
                  ease: 'linear',
                }}
                style={{ left: p.left }}
                className={`absolute bottom-0 rounded-full bg-[#0071E3]/35 dark:bg-[#64D2FF]/45 ${p.size}`}
              />
            ))}
          </div>

          <div className="relative z-10 text-center">
            <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#8E8E93]">
              Depth
            </div>
            <div className="font-mono text-[13px] font-bold text-[#1D1D1F] dark:text-white tabular-nums mt-0.5">
              {liveDepthScore}m
            </div>
          </div>

          <div className="relative z-10 flex-1 w-3.5 my-3 rounded-full bg-black/[0.08] dark:bg-white/[0.1]">
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <motion.div
                animate={{ height: `${depthPct}%` }}
                transition={{ type: 'spring', stiffness: 110, damping: 18 }}
                className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-[#64D2FF] via-[#0071E3] to-[#BF5AF2]"
              />
              {[25, 50, 75].map((pct) => (
                <div
                  key={pct}
                  className="absolute inset-x-0 h-[1px] bg-white/60 dark:bg-black/40"
                  style={{ top: `${pct}%` }}
                />
              ))}
            </div>

            {/* Glowing depth marker gliding downward with expanding trail rings */}
            <motion.div
              animate={{ top: `${depthPct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4"
            >
              {depthPulseKey > 0 && (
                <>
                  <motion.span
                    key={`ring-a-${depthPulseKey}`}
                    initial={{ scale: 1, opacity: 0.9 }}
                    animate={{ scale: 3.6, opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#0071E3] dark:border-[#64D2FF]"
                  />
                  <motion.span
                    key={`ring-b-${depthPulseKey}`}
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 4.8, opacity: 0 }}
                    transition={{ duration: 1.05, delay: 0.08, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#BF5AF2] dark:border-[#FFD60A]"
                  />
                </>
              )}
              <span className="relative block h-4 w-4 rounded-full bg-white dark:bg-[#0A84FF] border-2 border-[#0071E3] dark:border-white shadow-[0_0_16px_rgba(0,113,227,0.85)]" />
            </motion.div>
          </div>

          <div className="relative z-10 font-mono text-[10px] font-semibold text-[#8E8E93] tabular-nums">
            700m
          </div>
        </aside>
      </div>

      {/* Viewport-Wide 40-Particle Confetti Explosion Overlay (triggers on 80+ and 100 pts!) */}
      <AnimatePresence>
        {showConfetti && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          >
            {CONFETTI_PIECES.map((c) => (
              <motion.div
                key={`vp-${badgePopKey}-${c.id}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
                animate={{ x: c.x, y: c.y, opacity: [1, 1, 0], scale: [0.4, 1.35, 1], rotate: c.rotate }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.35, delay: c.delay, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute rounded-[2px] shadow-sm ${c.size}`}
                style={{ backgroundColor: c.color }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
