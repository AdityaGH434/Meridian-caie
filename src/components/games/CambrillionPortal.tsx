import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Diamond,
  Infinity as InfinityIcon,
  Layers,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CAIE_DOMAIN_ADAPTER,
  type CambrillionPrompt,
  type TopicPack,
} from '../../lib/cambrillion-data';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode } from '../../types/caie';
import { FormattedSciText } from '../ui/FormattedSciText';
import {
  MAX_SCORE,
  QUESTION_TIME_LIMIT_SEC,
  TOTAL_QUESTIONS,
  buildCambrillionShareCard,
  buildEndlessShareCard,
  buildPartyShareCard,
  getCachedAiVerdict,
  getDailySeedNumber,
  getMissedCambrillionPull,
  getSeenPromptIds,
  getThreeLearningAnswers,
  getTodaySeed,
  getVoyageWaypoint,
  isAllowedCambrillionInput,
  mapScoreToTier,
  markPromptSeen,
  matchCambrillionEntry,
  pickDailyCambrillionRun,
  pickNextUnseenPrompt,
  pickTopicPackRun,
  setCachedAiVerdict,
  type CambrillionRoundResult,
  type PartyStanding,
} from '../../utils/cambrillionLogic';
import { cambrillionSynth } from '../../utils/cambrillionAudio';
import { OdysseyLogoMark } from '../brand/OdysseyLogoMark';
import { MeridianVoyageTrack } from './MeridianVoyageTrack';
import { CambrillionConfetti } from './CambrillionConfetti';

interface CambrillionPortalProps {
  activeSubject: SubjectCode;
  totalXp: number;
  bestScore: number | null;
  initialPackId?: string;
  packRequestId?: number;
  exitLabel: string;
  onSelectSubject: (code: SubjectCode) => void;
  onExitPortal: () => void;
  onCompleteGame: (totalScore: number, xpEarned: number) => void;
  onOpenShareCard: (
    customText: string,
    scoreLabel: string,
    grid: string,
    xpEarned: number
  ) => void;
}

type PortalMode = 'daily' | 'endless' | 'packs' | 'party';
type PortalScreen = 'title' | 'arena' | 'summary';
type ArenaBeat = 'input' | 'checking' | 'result';

const SUBJECT_CODES: SubjectCode[] = ['9701', '9702', '9708', '9709'];
const DEFAULT_PLAYERS = ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'];
const SUSPENSE_DURATION_MS = 620;
const ALL_PROMPTS = CAIE_DOMAIN_ADAPTER.prompts;
const TOTAL_PROMPTS_COUNT = ALL_PROMPTS.length;
const BASE_AURORA_BG = [
  'radial-gradient(620px circle at 22% 18%, rgba(10, 132, 255, 0.24), transparent 72%)',
  'radial-gradient(680px circle at 78% 72%, rgba(191, 90, 242, 0.19), transparent 72%)',
  'radial-gradient(520px circle at 52% 48%, rgba(255, 214, 10, 0.11), transparent 74%)',
  'radial-gradient(circle at center, transparent 42%, rgba(4, 4, 7, 0.74) 100%)',
].join(', ');

interface RoomAurora {
  primary: string;
  secondary: string;
  accent: string;
}

function getRoomAurora(beat: ArenaBeat, screen: PortalScreen, score: number, valid: boolean, urgent: boolean): RoomAurora {
  if (screen === 'arena' && beat === 'result') {
    if (!valid || score <= 0) {
      return {
        primary: 'rgba(255, 69, 58, 0.34)',
        secondary: 'rgba(180, 30, 45, 0.2)',
        accent: 'rgba(255, 105, 97, 0.14)',
      };
    }
    if (score >= 100) {
      return {
        primary: 'rgba(255, 214, 10, 0.34)',
        secondary: 'rgba(191, 90, 242, 0.32)',
        accent: 'rgba(100, 210, 255, 0.32)',
      };
    }
    if (score >= 90) {
      return {
        primary: 'rgba(255, 214, 10, 0.32)',
        secondary: 'rgba(255, 159, 10, 0.24)',
        accent: 'rgba(191, 90, 242, 0.14)',
      };
    }
    if (score >= 70) {
      return {
        primary: 'rgba(191, 90, 242, 0.32)',
        secondary: 'rgba(94, 92, 230, 0.26)',
        accent: 'rgba(100, 210, 255, 0.16)',
      };
    }
    if (score >= 50) {
      return {
        primary: 'rgba(48, 209, 88, 0.28)',
        secondary: 'rgba(10, 132, 255, 0.18)',
        accent: 'rgba(100, 210, 255, 0.15)',
      };
    }
    if (score >= 30) {
      return {
        primary: 'rgba(100, 210, 255, 0.28)',
        secondary: 'rgba(10, 132, 255, 0.22)',
        accent: 'rgba(94, 92, 230, 0.14)',
      };
    }
    return {
      primary: 'rgba(142, 142, 147, 0.22)',
      secondary: 'rgba(72, 72, 74, 0.16)',
      accent: 'rgba(100, 210, 255, 0.08)',
    };
  }

  if (screen === 'arena' && urgent && beat === 'input') {
    return {
      primary: 'rgba(255, 69, 58, 0.26)',
      secondary: 'rgba(255, 159, 10, 0.2)',
      accent: 'rgba(94, 92, 230, 0.14)',
    };
  }

  // Signature cosmic obsidian volumetric glow
  return {
    primary: 'rgba(10, 132, 255, 0.26)',
    secondary: 'rgba(191, 90, 242, 0.2)',
    accent: 'rgba(255, 214, 10, 0.12)',
  };
}

function getScoreTextGradient(score: number): string {
  if (score >= 100) {
    return 'bg-gradient-to-br from-[#64D2FF] via-[#DA8FFF] to-[#FFD60A] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(255,214,10,0.45)]';
  }
  if (score >= 90) return 'text-[#FFD60A] drop-shadow-[0_0_32px_rgba(255,214,10,0.4)]';
  if (score >= 70) return 'text-[#DA8FFF] drop-shadow-[0_0_28px_rgba(191,90,242,0.4)]';
  if (score >= 50) return 'text-[#30D158] drop-shadow-[0_0_28px_rgba(48,209,88,0.38)]';
  if (score >= 30) return 'text-[#64D2FF] drop-shadow-[0_0_24px_rgba(100,210,255,0.35)]';
  if (score >= 10) return 'text-[#E5E5EA]';
  return 'text-[#FF453A] drop-shadow-[0_0_30px_rgba(255,69,58,0.45)]';
}

export function CambrillionPortal({
  activeSubject,
  totalXp,
  bestScore,
  initialPackId,
  packRequestId,
  exitLabel,
  onSelectSubject,
  onExitPortal,
  onCompleteGame,
  onOpenShareCard,
}: CambrillionPortalProps) {
  const [mode, setMode] = useState<PortalMode>(() => (initialPackId ? 'packs' : 'daily'));
  const [allSubjectsMix, setAllSubjectsMix] = useState(false);
  const [screen, setScreen] = useState<PortalScreen>('title');
  const [beat, setBeat] = useState<ArenaBeat>('input');
  const [muted, setMuted] = useState<boolean>(() => cambrillionSynth.isMuted());
  const [soundBadge, setSoundBadge] = useState(false);
  const [runNonce, setRunNonce] = useState(0);
  const [copiedInline, setCopiedInline] = useState(false);

  const seedDate = useMemo(() => getTodaySeed(), []);
  const seedNumber = useMemo(() => getDailySeedNumber(seedDate), [seedDate]);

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
      setScreen('title');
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

  const scopeLabel = allSubjectsMix
    ? 'All Subjects'
    : `${activeSubject} ${SUBJECTS[activeSubject].shortName}`;

  // Party state
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(DEFAULT_PLAYERS);
  const [partyResults, setPartyResults] = useState<CambrillionRoundResult[][]>(() =>
    Array.from({ length: 6 }, () => [])
  );
  const [playerTurn, setPlayerTurn] = useState(0);

  // Prompt & gameplay state
  const [qIndex, setQIndex] = useState(0);
  const [endlessPrompt, setEndlessPrompt] = useState<CambrillionPrompt | null>(null);
  const [loadingEndless, setLoadingEndless] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(QUESTION_TIME_LIMIT_SEC * 1000);
  const [isShaking, setIsShaking] = useState(false);

  const [results, setResults] = useState<CambrillionRoundResult[]>([]);
  const [currentResult, setCurrentResult] = useState<CambrillionRoundResult | null>(null);
  const [tickerScore, setTickerScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [voyagePulseKey, setVoyagePulseKey] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const deadlineRef = useRef(0);
  const rafTimerRef = useRef<number | null>(null);
  const rafTickerRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);
  const soundToastRef = useRef<number | null>(null);
  const lastTickSecRef = useRef(QUESTION_TIME_LIMIT_SEC);
  const lastChimedTierRef = useRef(0);
  const completedRef = useRef(false);

  const subjectPromptPool = useMemo(
    () => (allSubjectsMix ? ALL_PROMPTS : ALL_PROMPTS.filter((p) => p.subject === activeSubject)),
    [activeSubject, allSubjectsMix]
  );

  const deck = useMemo(() => {
    if (mode === 'packs' && activePack) {
      return pickTopicPackRun(ALL_PROMPTS, activePack.promptIds, runNonce);
    }
    return pickDailyCambrillionRun(
      subjectPromptPool,
      activeSubject,
      allSubjectsMix,
      seedDate,
      runNonce
    );
  }, [mode, activePack, subjectPromptPool, activeSubject, allSubjectsMix, seedDate, runNonce]);

  const currentPrompt: CambrillionPrompt | null =
    mode === 'endless' ? endlessPrompt : (deck[qIndex] ?? null);

  const clearTimers = useCallback(() => {
    if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    if (rafTickerRef.current) cancelAnimationFrame(rafTickerRef.current);
    if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
    rafTimerRef.current = null;
    rafTickerRef.current = null;
    shakeTimeoutRef.current = null;
  }, []);

  useEffect(
    () => () => {
      clearTimers();
      if (soundToastRef.current) window.clearTimeout(soundToastRef.current);
    },
    [clearTimers]
  );

  // Fetch non-repeating prompt for Endless mode (curated unseen pool -> live /api/cambrillion-question -> cycle)
  const loadNextEndlessPrompt = useCallback(
    async (recentPromptTexts: string[] = []) => {
      const pool = subjectPromptPool;

      const seen = getSeenPromptIds();
      const unseen = pickNextUnseenPrompt(pool, seen);
      if (unseen) {
        markPromptSeen(unseen.id);
        setEndlessPrompt(unseen);
        setBeat('input');
        setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
        lastTickSecRef.current = QUESTION_TIME_LIMIT_SEC;
        return;
      }

      // Generate a fresh non-repeating prompt via /api/cambrillion-question
      setLoadingEndless(true);
      const targetSubject: SubjectCode = allSubjectsMix
        ? SUBJECT_CODES[Math.floor(Math.random() * SUBJECT_CODES.length)]
        : activeSubject;

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 6000);
      try {
        const res = await fetch('/api/cambrillion-question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            subjectCode: targetSubject,
            seenPrompts: recentPromptTexts.slice(-8),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.prompt?.prompt && Array.isArray(data.prompt.entries)) {
            markPromptSeen(data.prompt.id);
            setEndlessPrompt(data.prompt as CambrillionPrompt);
            setLoadingEndless(false);
            setBeat('input');
            setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
            lastTickSecRef.current = QUESTION_TIME_LIMIT_SEC;
            return;
          }
        }
      } catch {
        // fallback cleanly to a shuffled curated prompt
      } finally {
        window.clearTimeout(timeoutId);
      }

      const fallback = pool[Math.floor(Math.random() * pool.length)];
      setEndlessPrompt(fallback ?? null);
      setLoadingEndless(false);
      setBeat('input');
      setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
      lastTickSecRef.current = QUESTION_TIME_LIMIT_SEC;
    },
    [subjectPromptPool, activeSubject, allSubjectsMix]
  );

  const triggerShake = useCallback(() => {
    setIsShaking(true);
    if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
    shakeTimeoutRef.current = window.setTimeout(() => setIsShaking(false), 480);
  }, []);

  const startScoreTicker = useCallback((target: number) => {
    if (rafTickerRef.current) cancelAnimationFrame(rafTickerRef.current);
    setTickerScore(0);
    lastChimedTierRef.current = 0;
    if (target <= 0) return;

    const start = performance.now();
    const duration = target === 100 ? 1100 : 760;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = t >= 1 ? target : Math.round(eased * target);
      setTickerScore(val);

      const stepTier = Math.floor(val / 10) * 10;
      if (stepTier > lastChimedTierRef.current && stepTier <= target) {
        lastChimedTierRef.current = stepTier;
        cambrillionSynth.playRollupChime(stepTier);
      }

      if (t < 1) {
        rafTickerRef.current = requestAnimationFrame(tick);
      } else {
        setVoyagePulseKey((k) => k + 1);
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

  // Switch back to Title Stage when mode or subject scope changes
  const switchMode = useCallback(
    (nextMode: PortalMode) => {
      clearTimers();
      setMode(nextMode);
      setScreen('title');
      setBeat('input');
      setCurrentResult(null);
      setShowConfetti(false);
    },
    [clearTimers]
  );

  const handleScopeChange = useCallback(
    (subject: SubjectCode | 'ALL') => {
      clearTimers();
      if (subject === 'ALL') {
        setAllSubjectsMix(true);
      } else {
        setAllSubjectsMix(false);
        onSelectSubject(subject);
      }
      setScreen('title');
      setBeat('input');
      setCurrentResult(null);
      setShowConfetti(false);
    },
    [clearTimers, onSelectSubject]
  );

  const launchGame = useCallback(() => {
    cambrillionSynth.unlock();
    cambrillionSynth.playLaunchWhoosh();
    clearTimers();
    setRunNonce((n) => n + 1);
    setQIndex(0);
    setPlayerTurn(0);
    setResults([]);
    setPartyResults(Array.from({ length: 6 }, () => []));
    setCurrentResult(null);
    setTickerScore(0);
    setShowConfetti(false);
    setAnswerInput('');
    setInputError(null);
    setCopiedInline(false);
    completedRef.current = false;
    setScreen('arena');

    if (mode === 'endless') {
      void loadNextEndlessPrompt([]);
    } else {
      setBeat('input');
      setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
      lastTickSecRef.current = QUESTION_TIME_LIMIT_SEC;
    }
  }, [clearTimers, mode, loadNextEndlessPrompt]);

  // Enter key launches from Title Stage
  useEffect(() => {
    if (screen !== 'title') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        launchGame();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, launchGame]);

  // 25.0s plasma countdown loop in Arena input beat
  useEffect(() => {
    if (screen !== 'arena' || beat !== 'input' || !currentPrompt || loadingEndless) return;
    requestAnimationFrame(() => inputRef.current?.focus());

    deadlineRef.current = performance.now() + QUESTION_TIME_LIMIT_SEC * 1000;
    lastTickSecRef.current = QUESTION_TIME_LIMIT_SEC;

    const tick = (now: number) => {
      const rem = Math.max(0, deadlineRef.current - now);
      setTimeLeftMs(rem);

      const secCeil = Math.ceil(rem / 1000);
      if (secCeil <= 5 && secCeil >= 1 && secCeil < lastTickSecRef.current) {
        lastTickSecRef.current = secCeil;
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
          note: 'The 25-second plasma clock drained to zero.',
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
  }, [screen, beat, currentPrompt, loadingEndless, qIndex, playerTurn, finalizeRound]);

  const finishEndlessRun = useCallback(() => {
    clearTimers();
    setScreen('summary');
    if (!completedRef.current && results.length > 0) {
      completedRef.current = true;
      const total = results.reduce((sum, r) => sum + r.score, 0);
      onCompleteGame(Math.min(MAX_SCORE, total), Math.max(20, Math.round(total * 0.4)));
    }
  }, [clearTimers, onCompleteGame, results]);

  const advanceNextPrompt = useCallback(() => {
    clearTimers();
    setAnswerInput('');
    setInputError(null);
    setCurrentResult(null);
    setTickerScore(0);
    setShowConfetti(false);

    if (mode === 'endless') {
      setQIndex((prev) => prev + 1);
      void loadNextEndlessPrompt(results.map((r) => r.prompt.prompt));
      return;
    }

    if (mode === 'party') {
      const nextTurn = playerTurn + 1;
      if (nextTurn < playerCount) {
        setPlayerTurn(nextTurn);
        setBeat('input');
        setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
        return;
      }
      if (qIndex + 1 >= TOTAL_QUESTIONS) {
        setScreen('summary');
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
      setBeat('input');
      setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
      return;
    }

    if (qIndex + 1 >= TOTAL_QUESTIONS) {
      setScreen('summary');
      if (!completedRef.current) {
        completedRef.current = true;
        const total = results.reduce((sum, r) => sum + r.score, 0);
        onCompleteGame(total, Math.max(20, Math.round(total * 0.4)));
      }
      return;
    }

    setQIndex((prev) => prev + 1);
    setBeat('input');
    setTimeLeftMs(QUESTION_TIME_LIMIT_SEC * 1000);
  }, [
    clearTimers,
    mode,
    loadNextEndlessPrompt,
    results,
    playerTurn,
    playerCount,
    qIndex,
    partyResults,
    onCompleteGame,
  ]);

  // Space / Enter advances from Result explosion
  useEffect(() => {
    if (screen !== 'arena' || beat !== 'result') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        advanceNextPrompt();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, beat, advanceNextPrompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (screen !== 'arena' || beat !== 'input' || !currentPrompt) return;

    cambrillionSynth.unlock();

    const guard = isAllowedCambrillionInput(answerInput);
    if (!guard.ok) {
      setInputError(guard.message || 'Enter a valid syllabus term.');
      triggerShake();
      cambrillionSynth.playInvalidThud();
      return;
    }

    if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    setInputError(null);
    setBeat('checking');
    cambrillionSynth.playSuspenseHum();

    const submitted = answerInput.trim();
    const suspensePromise = new Promise((res) => window.setTimeout(res, SUSPENSE_DURATION_MS));

    // 1. Local pre-verified dictionary
    const localHit = matchCambrillionEntry(currentPrompt, submitted);
    if (localHit) {
      await suspensePromise;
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

    // 2. Client AI cache
    const cached = getCachedAiVerdict(currentPrompt.subject, currentPrompt.id, submitted);
    if (cached) {
      await suspensePromise;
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

    // 3. Live Gemini validator (/api/validate-cambrillion)
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3800);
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
        suspensePromise,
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
              note: verdict.note || 'Verified on the CAIE syllabus.',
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
      await suspensePromise;
    } finally {
      window.clearTimeout(timeoutId);
    }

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

  const handleToggleMute = () => {
    const nextMuted = cambrillionSynth.toggleMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      setSoundBadge(true);
      if (soundToastRef.current) window.clearTimeout(soundToastRef.current);
      soundToastRef.current = window.setTimeout(() => setSoundBadge(false), 1600);
    } else {
      setSoundBadge(false);
    }
  };

  const activePlayerScore = useMemo(
    () =>
      mode === 'party'
        ? (partyResults[playerTurn] ?? []).reduce((s, r) => s + r.score, 0)
        : results.reduce((s, r) => s + r.score, 0),
    [mode, partyResults, playerTurn, results]
  );

  const liveVoyageScore = Math.max(
    0,
    Math.min(
      MAX_SCORE,
      screen === 'arena' && beat === 'result' && currentResult?.valid
        ? activePlayerScore - currentResult.score + tickerScore
        : activePlayerScore
    )
  );

  const secondsLeft = timeLeftMs / 1000;
  const timerPct = Math.max(0, Math.min(100, (timeLeftMs / (QUESTION_TIME_LIMIT_SEC * 1000)) * 100));
  const timerUrgent = screen === 'arena' && beat === 'input' && secondsLeft < 7.0;
  const timerAmber = screen === 'arena' && beat === 'input' && secondsLeft < 13.0 && !timerUrgent;
  const resultScoreForTint = currentResult?.valid ? tickerScore : 0;
  const showTintAurora = (screen === 'arena' && beat === 'result') || timerUrgent;
  const aurora = useMemo(
    () => getRoomAurora(beat, screen, resultScoreForTint, Boolean(currentResult?.valid), timerUrgent),
    [beat, screen, resultScoreForTint, currentResult?.valid, timerUrgent]
  );
  const tintAuroraBg = useMemo(
    () =>
      [
        `radial-gradient(620px circle at 22% 18%, ${aurora.primary}, transparent 72%)`,
        `radial-gradient(680px circle at 78% 72%, ${aurora.secondary}, transparent 72%)`,
        `radial-gradient(520px circle at 52% 48%, ${aurora.accent}, transparent 74%)`,
      ].join(', '),
    [aurora.primary, aurora.secondary, aurora.accent]
  );

  const currentTier = useMemo(
    () => mapScoreToTier(currentResult?.valid ? tickerScore : 0),
    [currentResult?.valid, tickerScore]
  );
  const endlessStreak = useMemo(
    () => results.filter((r) => r.valid && r.score > 0).length,
    [results]
  );

  const copyShareCardText = async (text: string, scoreLabel: string, grid: string, xp: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedInline(true);
      window.setTimeout(() => setCopiedInline(false), 2000);
    } catch {
      onOpenShareCard(text, scoreLabel, grid, xp);
    }
  };

  const handleCopySummary = () => {
    const dateLabel = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    if (mode === 'party') {
      const standings: PartyStanding[] = Array.from({ length: playerCount }, (_, i) => ({
        name: playerNames[i]?.trim() || `Player ${i + 1}`,
        score: (partyResults[i] ?? []).reduce((s, r) => s + r.score, 0),
        results: partyResults[i] ?? [],
      })).sort((a, b) => b.score - a.score);
      const top = standings[0];
      const text = buildPartyShareCard({ scopeLabel, standings });
      void copyShareCardText(
        text,
        `${top?.score ?? 0} / ${MAX_SCORE}`,
        (top?.results ?? []).map((r) => mapScoreToTier(r.score).emoji).join(''),
        Math.max(20, Math.round((top?.score ?? 0) * 0.4))
      );
      return;
    }

    if (mode === 'endless') {
      const totalScore = results.reduce((s, r) => s + r.score, 0);
      const text = buildEndlessShareCard({ scopeLabel, results });
      void copyShareCardText(
        text,
        `${totalScore} pts`,
        results.slice(-14).map((r) => mapScoreToTier(r.score).emoji).join(''),
        Math.max(20, Math.round(totalScore * 0.4))
      );
      return;
    }

    const label = mode === 'packs' && activePack ? activePack.label : scopeLabel;
    const card = buildCambrillionShareCard({ scopeLabel: label, dateLabel, results });
    void copyShareCardText(
      card.text,
      `${card.totalScore} / ${MAX_SCORE}`,
      card.grid,
      Math.max(20, Math.round(card.totalScore * 0.4))
    );
  };

  const activePlayerName = playerNames[playerTurn]?.trim() || `Player ${playerTurn + 1}`;

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden bg-[#040407] text-white flex flex-col select-none"
      role="application"
      aria-label="Cambrillion Full-Screen Game Portal"
    >
      {/* GPU-Friendly Pre-Faded Radial Ambient Backdrop (zero CSS blur, zero background repaint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ backgroundImage: BASE_AURORA_BG, transform: 'translateZ(0)' }}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 will-change-[opacity] ${
            showTintAurora ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundColor: '#040407',
            backgroundImage: `${tintAuroraBg}, radial-gradient(circle at center, transparent 42%, rgba(4,4,7,0.74) 100%)`,
            transform: 'translateZ(0)',
          }}
        />
        {/* Suspense dimming overlay (opacity-only GPU transition) */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-200 will-change-[opacity] ${
            screen === 'arena' && beat === 'checking' ? 'opacity-55' : 'opacity-0'
          }`}
        />
      </div>

      {/* Full-Width Top-Edge 25.0s Plasma Countdown Bar (GPU scaleX transform) */}
      <div className="relative z-30 h-[4px] w-full bg-white/[0.08] shrink-0 overflow-hidden">
        <div
          className={`h-full w-full origin-left will-change-transform transition-colors duration-200 ${
            timerUrgent
              ? 'bg-gradient-to-r from-[#FF453A] via-[#FF6961] to-[#FF9F0A] shadow-[0_0_16px_rgba(255,69,58,0.85)] animate-pulse'
              : timerAmber
                ? 'bg-gradient-to-r from-[#FF9F0A] to-[#FFD60A] shadow-[0_0_14px_rgba(255,159,10,0.65)]'
                : 'bg-gradient-to-r from-[#0A84FF] via-[#64D2FF] to-[#BF5AF2] shadow-[0_0_14px_rgba(100,210,255,0.65)]'
          }`}
          style={{
            transform: `scaleX(${
              screen === 'arena' ? (beat === 'result' ? 0 : timerPct / 100) : 1
            }) translateZ(0)`,
            opacity: screen === 'arena' ? 1 : 0.28,
          }}
        />
      </div>

      {/* Minimal Floating Game HUD (Top Edge Only) */}
      <header className="relative z-30 w-full px-3 sm:px-5 pt-2.5 sm:pt-3 pb-1.5 flex items-center justify-between gap-2 shrink-0">
        {/* Top-Left Exit Pill + Odyssey Ship SVG */}
        <button
          type="button"
          onClick={onExitPortal}
          aria-label={`Exit Cambrillion and return to ${exitLabel}`}
          className="inline-flex items-center gap-2 h-9 px-3 sm:px-3.5 rounded-full bg-[#0E121B]/82 hover:bg-white/[0.12] border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-[12px] sm:text-[12.5px] font-semibold text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-white/65" />
          <OdysseyLogoMark variant="navbar" className="h-[18px] w-[20px] shrink-0 text-[#64D2FF]" />
          <span className="hidden sm:inline whitespace-nowrap">Meridian CAIE</span>
        </button>

        {/* Top-Center Segmented Mode Switcher */}
        <nav
          aria-label="Cambrillion game modes"
          className="hidden md:inline-flex items-center p-0.5 rounded-full bg-[#0E121B]/82 border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-[12px] font-semibold"
        >
          {(
            [
              { id: 'daily', label: 'Daily 7', icon: Calendar },
              { id: 'endless', label: 'Endless', icon: InfinityIcon },
              { id: 'packs', label: 'Topic Packs', icon: Layers },
              { id: 'party', label: 'Party (2–6)', icon: Users },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchMode(id)}
                className={`relative inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'text-white' : 'text-white/55 hover:text-white/90'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portal-mode-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white/[0.16] border border-white/[0.16] shadow-[0_2px_10px_rgba(0,0,0,0.4)] will-change-transform"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Top-Right Subject Filter, Sound Toggle & XP */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="hidden lg:inline-flex items-center p-0.5 rounded-full bg-[#0E121B]/82 border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-[11px] font-semibold"
            role="group"
            aria-label="Filter Cambrillion subject"
          >
            {([...SUBJECT_CODES, 'ALL'] as const).map((code) => {
              const active = code === 'ALL' ? allSubjectsMix : !allSubjectsMix && activeSubject === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleScopeChange(code)}
                  className={`h-7 px-2.5 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0A84FF] text-white shadow-[0_0_12px_rgba(10,132,255,0.45)]'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {code === 'ALL' ? 'All' : code}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Select Cambrillion subject"
            value={allSubjectsMix ? 'ALL' : activeSubject}
            onChange={(e) => handleScopeChange(e.target.value as SubjectCode | 'ALL')}
            className="lg:hidden h-9 rounded-full bg-[#0E121B]/88 border border-white/[0.14] px-2.5 text-[11.5px] font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#64D2FF] cursor-pointer"
          >
            {SUBJECT_CODES.map((code) => (
              <option key={code} value={code} className="bg-[#0B0B0F] text-white">
                {code}
              </option>
            ))}
            <option value="ALL" className="bg-[#0B0B0F] text-white">
              All
            </option>
          </select>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'Enable sound effects' : 'Mute sound effects'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0E121B]/82 hover:bg-white/[0.12] border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-white/50" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#64D2FF]" />
            )}
          </button>

          <div
            className="hidden sm:inline-flex items-center h-9 px-3 rounded-full bg-[#0E121B]/82 border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-[12px] font-bold font-mono tabular-nums text-[#64D2FF] whitespace-nowrap"
            aria-label={`Cumulative XP: ${totalXp}`}
          >
            {soundBadge ? 'Sound ✓' : `${totalXp.toLocaleString()} XP`}
          </div>
        </div>
      </header>

      {/* Mobile Mode Switcher Row (<md) */}
      <div className="md:hidden relative z-30 flex items-center justify-center px-3 pb-1 shrink-0">
        <div className="inline-flex items-center p-0.5 rounded-full bg-[#0E121B]/82 border border-white/[0.13] text-[11px] font-semibold">
          {(
            [
              { id: 'daily', label: 'Daily 7' },
              { id: 'endless', label: 'Endless' },
              { id: 'packs', label: 'Packs' },
              { id: 'party', label: 'Party' },
            ] as const
          ).map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => switchMode(id)}
              className={`h-7 px-2.5 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                mode === id ? 'bg-white/[0.16] text-white' : 'text-white/55'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Dynamic 3-Screen Game Stage */}
      <main className="relative z-20 flex-1 min-h-0 flex flex-col overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {/* ==================== SCREEN A: TITLE STAGE ==================== */}
          {screen === 'title' && (
            <motion.section
              key="portal-screen-title"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 sm:px-6 pb-6 text-center gap-5 sm:gap-6 will-change-transform"
            >
              {/* Animated Iridescent Diamond / Odyssey Compass Emblem (zero CSS blur overhead) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="relative flex items-center justify-center will-change-transform"
                style={{ transform: 'translateZ(0)' }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-44 w-44 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(100,210,255,0.42) 0%, rgba(191,90,242,0.24) 36%, rgba(10,132,255,0.12) 56%, transparent 72%)',
                  }}
                />
                <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-[22px] bg-[#0B0D14]/94 border border-white/25 flex items-center justify-center shadow-[0_12px_36px_rgba(10,132,255,0.34),inset_0_1px_0_rgba(255,255,255,0.16)]">
                  <Diamond className="h-8 w-8 sm:h-10 sm:w-10 text-[#64D2FF] drop-shadow-[0_0_12px_rgba(100,210,255,0.85)]" />
                </div>
              </motion.div>

              <div className="space-y-2.5 max-w-4xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/[0.12] px-3.5 py-1 text-[11.5px] font-mono font-semibold tracking-[0.06em] text-white/75 tabular-nums">
                  <span className="text-[#64D2FF]">
                    {mode === 'daily'
                      ? `DAILY SEED #${seedNumber}`
                      : mode === 'endless'
                        ? 'ENDLESS ARCHIVE'
                        : mode === 'packs'
                          ? 'TOPIC PACK RUN'
                          : 'PASS & PLAY PARTY'}
                  </span>
                  <span className="text-white/30">•</span>
                  <span>{scopeLabel}</span>
                  {bestScore !== null && (
                    <>
                      <span className="text-white/30">•</span>
                      <span className="text-[#FFD60A]">BEST {bestScore}/{MAX_SCORE}</span>
                    </>
                  )}
                </div>

                <h1
                  className="font-display text-[44px] sm:text-[72px] lg:text-[92px] font-black tracking-[-0.045em] leading-[0.95] text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #FFFFFF 18%, #D8E8FF 58%, #64D2FF 100%)',
                  }}
                >
                  CAMBRILLION
                </h1>

                <p className="text-[14px] sm:text-[17px] text-white/60 max-w-xl mx-auto font-medium">
                  Name the rarest valid answer on the Cambridge syllabus. Survive 25 seconds. Sail to{' '}
                  <span className="text-[#FFD60A] font-semibold">The Prime Meridian</span>.
                </p>
              </div>

              {/* Optional Topic Pack Picker */}
              {mode === 'packs' && activePack && (
                <div className="w-full max-w-md flex flex-col items-center gap-1.5">
                  <select
                    aria-label="Choose a Cambrillion topic pack"
                    value={selectedPackId}
                    onChange={(e) => setSelectedPackId(e.target.value)}
                    className="w-full h-11 rounded-2xl bg-white/[0.08] border border-white/20 px-4 text-[13.5px] font-semibold text-white text-center focus:outline-none focus:ring-2 focus:ring-[#64D2FF] cursor-pointer"
                  >
                    {topicPacks.map((pack) => (
                      <option key={pack.id} value={pack.id} className="bg-[#0B0B0F] text-white">
                        {pack.label}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11.5px] text-white/45">{activePack.description}</span>
                </div>
              )}

              {/* Optional Party Mode Setup */}
              {mode === 'party' && (
                <div className="w-full max-w-lg rounded-2xl bg-[#0D1018]/86 border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-white/70">Local Crew</span>
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease players"
                        disabled={playerCount <= 2}
                        onClick={() => setPlayerCount((c) => Math.max(2, c - 1))}
                        className="h-7 w-7 rounded-full flex items-center justify-center bg-white/[0.12] text-white disabled:opacity-40 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono text-[12.5px] font-bold tabular-nums w-16 text-center">
                        {playerCount} Players
                      </span>
                      <button
                        type="button"
                        aria-label="Increase players"
                        disabled={playerCount >= 6}
                        onClick={() => setPlayerCount((c) => Math.min(6, c + 1))}
                        className="h-7 w-7 rounded-full flex items-center justify-center bg-white/[0.12] text-white disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Array.from({ length: playerCount }, (_, idx) => (
                      <input
                        key={idx}
                        type="text"
                        maxLength={16}
                        aria-label={`Player ${idx + 1} name`}
                        value={playerNames[idx]}
                        onChange={(e) =>
                          setPlayerNames((prev) =>
                            prev.map((n, i) => (i === idx ? e.target.value : n))
                          )
                        }
                        className="h-9 rounded-xl bg-white/[0.08] border border-white/[0.15] px-3 text-[12.5px] font-medium text-white text-center focus:outline-none focus:ring-2 focus:ring-[#64D2FF]"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Glowing PLAY CTA */}
              <div className="flex flex-col items-center gap-2.5 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.045, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  onClick={launchGame}
                  className="group relative inline-flex h-14 sm:h-16 items-center gap-3 rounded-full bg-gradient-to-r from-[#0A84FF] via-[#5E5CE6] to-[#64D2FF] px-10 sm:px-14 text-[17px] sm:text-[19px] font-black tracking-[0.08em] text-white shadow-[0_0_46px_rgba(10,132,255,0.52),0_0_18px_rgba(100,210,255,0.32)] hover:shadow-[0_0_60px_rgba(100,210,255,0.72)] transition-shadow cursor-pointer will-change-transform"
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>PLAY</span>
                </motion.button>
                <span className="text-[11px] font-mono tracking-[0.04em] text-zinc-400 pb-[env(safe-area-inset-bottom)]">
                  Press Enter to launch · {TOTAL_PROMPTS_COUNT} curated prompts
                </span>
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN B & C: ACTIVE ARENA + EXPLOSION ==================== */}
          {screen === 'arena' && (
            <motion.section
              key="portal-screen-arena"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 min-h-0 flex flex-col justify-between px-4 sm:px-6 lg:px-10 pt-2 sm:pt-4 lg:pt-6 pb-6 will-change-transform"
            >
              {/* Center Arena (upper-center safe for iPad on-screen keyboard) */}
              <div className="flex-1 min-h-0 flex flex-col items-center justify-start lg:justify-center gap-3 sm:gap-5 max-w-5xl w-full mx-auto pt-2 sm:pt-4 lg:pt-0">
                {/* Round Meta Row */}
                <div className="w-full flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/[0.14] px-3.5 py-1 font-mono text-[11.5px] font-bold tracking-[0.06em] text-white tabular-nums">
                    {mode === 'endless'
                      ? `ENDLESS STREAK #${endlessStreak}`
                      : `ROUND ${qIndex + 1} / ${TOTAL_QUESTIONS}`}
                  </span>

                  {mode === 'party' && (
                    <span className="inline-flex items-center rounded-full bg-[#BF5AF2]/20 border border-[#BF5AF2]/35 px-3 py-1 text-[11.5px] font-bold text-[#DA8FFF]">
                      {activePlayerName}’s Turn
                    </span>
                  )}

                  {currentPrompt && (
                    <span className="inline-flex items-center rounded-full bg-[#0A84FF]/18 border border-[#64D2FF]/30 px-3 py-1 text-[11.5px] font-semibold text-[#64D2FF]">
                      {currentPrompt.subject} • {currentPrompt.category}
                    </span>
                  )}

                  {beat !== 'result' && (
                    <span
                      className={`inline-flex items-center font-mono text-[13px] font-black tabular-nums ${
                        timerUrgent
                          ? 'text-[#FF453A] animate-pulse'
                          : timerAmber
                            ? 'text-[#FFD60A]'
                            : 'text-white/80'
                      }`}
                    >
                      {secondsLeft.toFixed(1)}s
                    </span>
                  )}

                  {mode === 'endless' && results.length > 0 && (
                    <button
                      type="button"
                      onClick={finishEndlessRun}
                      className="inline-flex items-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] px-3 py-1 text-[11.5px] font-semibold text-white/75 hover:text-white transition-colors cursor-pointer"
                    >
                      Cash Out & Share
                    </button>
                  )}
                </div>

                {/* Massive Centered Prompt */}
                {loadingEndless || !currentPrompt ? (
                  <div className="py-10 text-center space-y-2">
                    <div className="inline-flex h-10 w-10 rounded-full border-2 border-[#64D2FF] border-t-transparent animate-spin" />
                    <p className="text-[14px] font-medium text-white/60">
                      Charting fresh syllabus prompt...
                    </p>
                  </div>
                ) : (
                  <motion.h2
                    key={`${currentPrompt.id}-${playerTurn}`}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className={`font-display font-bold tracking-tight text-white text-center max-w-4xl leading-[1.12] transition-opacity ${
                      beat === 'result'
                        ? 'text-lg sm:text-2xl text-white/60'
                        : 'text-2xl sm:text-4xl lg:text-[46px]'
                    }`}
                  >
                    <FormattedSciText text={currentPrompt.prompt} />
                  </motion.h2>
                )}

                {/* Liquid Glass Answer Capsule (Input + 0.6s Suspense Beam) */}
                {beat !== 'result' && currentPrompt && !loadingEndless && (
                  <motion.form
                    onSubmit={handleSubmit}
                    animate={isShaking ? { x: [-16, 16, -12, 12, -6, 6, 0] } : { x: 0 }}
                    transition={{ duration: 0.45 }}
                    className="relative w-full max-w-2xl space-y-2.5 pt-1"
                  >
                    <div className="relative overflow-hidden rounded-2xl">
                      <input
                        ref={inputRef}
                        type="text"
                        autoFocus
                        aria-label="Enter a valid syllabus answer"
                        disabled={beat === 'checking'}
                        value={answerInput}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                        }}
                        onChange={(e) => {
                          setAnswerInput(e.target.value);
                          if (inputError) setInputError(null);
                        }}
                        placeholder={
                          beat === 'checking'
                            ? 'Consulting Examiner Archive...'
                            : 'Type your rarest valid answer...'
                        }
                    className={`w-full h-14 sm:h-16 px-6 text-lg sm:text-xl font-semibold text-center text-white placeholder:text-white/35 rounded-2xl bg-[#0D111B]/88 border focus:outline-none transition-colors disabled:opacity-90 ${
                          isShaking || timerUrgent
                            ? 'border-[#FF453A] shadow-[0_0_40px_rgba(255,69,58,0.32)]'
                            : 'border-white/20 focus:border-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] focus:shadow-[0_0_52px_rgba(56,189,248,0.28)]'
                        }`}
                      />

                      {/* 0.6s Suspense Light-Beam Scan */}
                      {beat === 'checking' && (
                        <motion.div
                          aria-hidden="true"
                          initial={{ x: '-100%' }}
                          animate={{ x: '220%' }}
                          transition={{ repeat: Infinity, duration: 0.65, ease: 'easeInOut' }}
                          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#64D2FF]/55 to-transparent skew-x-[-18deg] will-change-transform"
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      {beat === 'checking' ? (
                        <span className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-[#64D2FF] animate-pulse">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Consulting Examiner Archive...</span>
                        </span>
                      ) : inputError ? (
                        <span className="text-[12.5px] font-semibold text-[#FF6961]">
                          {inputError}
                        </span>
                      ) : (
                        <span className="text-[11.5px] font-mono text-white/35">
                          Press Enter to lock in
                        </span>
                      )}
                    </div>
                  </motion.form>
                )}

                {/* Screen C: Full-Stage Rarity Explosion / Invalid Recoil */}
                {beat === 'result' && currentResult && (
                  <motion.div
                    initial={{ scale: 0.72, opacity: 0 }}
                    animate={
                      currentResult.valid
                        ? { scale: [0.72, 1.06, 1], opacity: 1 }
                        : { x: [-16, 16, -12, 12, -6, 6, 0], scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-3xl flex flex-col items-center text-center gap-3 sm:gap-4 will-change-transform"
                  >
                    {/* Tier Badge */}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-[11.5px] sm:text-[12px] font-black tracking-[0.1em] uppercase ${
                        currentResult.valid
                          ? currentTier.badgeClass
                          : 'bg-[#FF453A]/20 text-[#FF6961] border border-[#FF453A]/40'
                      }`}
                    >
                      <span>{currentResult.valid ? currentTier.emoji : '🟥'}</span>
                      <span>
                        {currentResult.valid
                          ? currentTier.label
                          : currentResult.reason === 'timeout'
                            ? 'TIME EXPIRED'
                            : 'OFF-SYLLABUS'}
                      </span>
                    </span>

                    {/* Monumental Score Counter */}
                    <div
                      className={`font-display text-6xl sm:text-7xl md:text-8xl font-black leading-none tracking-[-0.04em] tabular-nums ${getScoreTextGradient(
                        currentResult.valid ? tickerScore : 0
                      )}`}
                    >
                      {currentResult.valid ? tickerScore : 0}
                      <span className="text-2xl sm:text-3xl font-bold text-white/40 ml-2">
                        PTS
                      </span>
                    </div>

                    {/* Canonical Answer + Examiner Note */}
                    <div className="space-y-1 max-w-xl">
                      <div className="text-[17px] sm:text-[20px] font-bold text-white">
                        <FormattedSciText
                          text={currentResult.valid ? currentResult.canonical : currentResult.userAnswer}
                        />
                      </div>
                      <p className="text-[12.5px] sm:text-[13.5px] text-white/65 leading-relaxed">
                        <FormattedSciText text={currentResult.note} />
                      </p>
                    </div>

                    {/* Valid: Glowing Gold "100 PT PRIME MERIDIAN PULL" Badge */}
                    {currentResult.valid && currentResult.missedPull && (
                      <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#FFD60A]/12 border border-[#FFD60A]/40 px-4 py-2 text-[12px] sm:text-[13px] shadow-[0_0_28px_rgba(255,214,10,0.16)]">
                        <span className="font-mono font-black tracking-[0.06em] text-[#FFD60A]">
                          {currentResult.score >= 100
                            ? 'ANOTHER 100 PT GEM:'
                            : '100 PT PRIME MERIDIAN PULL:'}
                        </span>
                        <span className="font-bold text-white">
                          <FormattedSciText text={currentResult.missedPull.answer} />
                        </span>
                      </div>
                    )}

                    {/* Invalid: 3 Valid Syllabus Answers (10pt Common → 100pt Prime Meridian) */}
                    {!currentResult.valid && (
                      <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                        {currentResult.learningTrio.map((item) => (
                          <div
                            key={item.answer}
                            className="rounded-xl bg-white/[0.06] border border-white/[0.12] px-3 py-2 text-left"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono font-bold">
                              <span
                                className={
                                  item.score >= 100
                                    ? 'text-[#FFD60A]'
                                    : item.score >= 50
                                      ? 'text-[#64D2FF]'
                                      : 'text-white/50'
                                }
                              >
                                {item.score >= 100 ? 'PRIME MERIDIAN' : item.score >= 50 ? 'RARE' : 'COMMON'}
                              </span>
                              <span className="text-white tabular-nums">{item.score} pts</span>
                            </div>
                            <div className="text-[13px] font-semibold text-white truncate mt-0.5">
                              <FormattedSciText text={item.answer} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Next Prompt Action */}
                    <button
                      type="button"
                      onClick={advanceNextPrompt}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-white text-[#040407] hover:bg-white/90 px-7 text-[14px] font-bold shadow-[0_0_32px_rgba(255,255,255,0.28)] transition-all cursor-pointer mt-1"
                    >
                      <span>
                        {mode !== 'endless' &&
                        qIndex + 1 >= TOTAL_QUESTIONS &&
                        (mode !== 'party' || playerTurn + 1 >= playerCount)
                          ? 'View Voyage Summary'
                          : 'Next Prompt'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Bottom Dock: Wide Odyssey Meridian Voyage Horizon Arc (0 -> 700 pts) */}
              <div className="w-full max-w-5xl mx-auto pt-2 sm:pt-3 pb-[env(safe-area-inset-bottom)] shrink-0">
                <MeridianVoyageTrack score={liveVoyageScore} pulseKey={voyagePulseKey} compact />
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN D: SUMMARY & VIRAL SHARE CARD ==================== */}
          {screen === 'summary' && (
            <motion.section
              key="portal-screen-summary"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 sm:px-6 overflow-y-auto pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              {(() => {
                const isParty = mode === 'party';
                const partyStandings: PartyStanding[] = isParty
                  ? Array.from({ length: playerCount }, (_, i) => ({
                      name: playerNames[i]?.trim() || `Player ${i + 1}`,
                      score: (partyResults[i] ?? []).reduce((s, r) => s + r.score, 0),
                      results: partyResults[i] ?? [],
                    })).sort((a, b) => b.score - a.score)
                  : [];

                const displayScore = isParty
                  ? (partyStandings[0]?.score ?? 0)
                  : results.reduce((sum, r) => sum + r.score, 0);
                const { current: finalWaypoint } = getVoyageWaypoint(
                  Math.min(MAX_SCORE, displayScore)
                );
                const validPulls = (isParty ? partyStandings[0]?.results ?? [] : results).filter(
                  (r) => r.valid && r.score > 0
                );
                const bestPull =
                  validPulls.length > 0
                    ? [...validPulls].sort((a, b) => b.score - a.score)[0]
                    : null;

                return (
                  <div className="w-full max-w-2xl rounded-[28px] bg-[#0B0D14]/94 border border-white/[0.14] p-5 sm:p-7 space-y-5 shadow-[0_24px_70px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11.5px] font-mono font-bold tracking-[0.06em] uppercase text-[#64D2FF]">
                          {isParty ? <Trophy className="h-3.5 w-3.5 text-[#FFD60A]" /> : <Diamond className="h-3.5 w-3.5" />}
                          <span>
                            {isParty
                              ? `${partyStandings[0]?.name} Wins`
                              : mode === 'endless'
                                ? `Endless Run · ${results.length} Rounds`
                                : `Voyage Complete · Seed #${seedNumber}`}
                          </span>
                        </div>
                        <div className="font-display text-5xl sm:text-6xl font-black tracking-tight text-white tabular-nums leading-none mt-1">
                          {displayScore}
                          {mode !== 'endless' && (
                            <span className="text-xl sm:text-2xl font-semibold text-white/40 ml-1.5">
                              / {MAX_SCORE}
                            </span>
                          )}
                        </div>
                        <p className="text-[13px] text-white/65 mt-1">
                          Furthest Waypoint:{' '}
                          <strong className="text-[#FFD60A]">{finalWaypoint.name}</strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A84FF] hover:bg-[#409CFF] px-5 text-[13px] font-bold text-white shadow-[0_0_24px_rgba(10,132,255,0.45)] transition-colors cursor-pointer"
                        >
                          {copiedInline ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                          <span>{copiedInline ? 'Copied Card!' : 'Copy #Cambrillion Card'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={launchGame}
                          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white/[0.1] hover:bg-white/[0.16] border border-white/[0.14] px-4 text-[13px] font-semibold text-white transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Play Again</span>
                        </button>
                      </div>
                    </div>

                    <MeridianVoyageTrack score={Math.min(MAX_SCORE, displayScore)} pulseKey={voyagePulseKey} compact />

                    {bestPull && (
                      <div className="rounded-2xl bg-gradient-to-r from-[#0A84FF]/15 via-[#BF5AF2]/15 to-[#FFD60A]/15 border border-white/[0.12] px-4 py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[10.5px] font-mono font-bold uppercase tracking-[0.06em] text-white/55">
                            Best Pull
                          </div>
                          <div className="text-[15px] font-bold text-white truncate">
                            {mapScoreToTier(bestPull.score).emoji} {bestPull.canonical}
                          </div>
                        </div>
                        <span className="font-mono text-[20px] font-black text-[#FFD60A] tabular-nums shrink-0">
                          {bestPull.score} pts
                        </span>
                      </div>
                    )}

                    {/* Compact Rarity Grid / Party Standings */}
                    {isParty ? (
                      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                        {partyStandings.map((p, idx) => (
                          <div key={`${p.name}-${idx}`} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-6 text-[15px]">
                                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`}
                              </span>
                              <span className="font-semibold text-[14px] text-white truncate">{p.name}</span>
                              <span className="text-[12px]">
                                {p.results.map((r) => mapScoreToTier(r.score).emoji).join('')}
                              </span>
                            </div>
                            <span className="font-mono font-bold text-[#64D2FF] tabular-nums">
                              {p.score} pts
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="max-h-40 overflow-y-auto divide-y divide-white/[0.08] border-y border-white/[0.08]">
                        {results.map((r, idx) => {
                          const tier = mapScoreToTier(r.score);
                          return (
                            <div key={`${r.prompt.id}-${idx}`} className="py-2 flex items-center justify-between gap-3 text-[12.5px]">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="font-mono text-[11px] text-white/40 w-5 shrink-0">
                                  Q{idx + 1}
                                </span>
                                <span aria-hidden="true">{tier.emoji}</span>
                                <span className="font-medium text-white truncate">
                                  {r.valid ? r.canonical : r.reason === 'timeout' ? 'Time Expired' : r.userAnswer}
                                </span>
                              </div>
                              <span className="font-mono font-bold text-white tabular-nums shrink-0">
                                {r.score} pts
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* 56-Particle Full-Viewport Confetti & Light-Streak Burst (80–100 pts) */}
      <CambrillionConfetti
        active={screen === 'arena' && beat === 'result' && showConfetti}
        isPerfect={Boolean(currentResult?.valid && currentResult.score >= 100)}
      />
    </div>
  );
}
