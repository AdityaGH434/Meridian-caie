import { startTransition, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TopNav } from './components/layout/TopNav';
import {
  CommandPalette,
  type PaletteAction,
} from './components/layout/CommandPalette';
import { HeroLandingView } from './components/home/HeroLandingView';
import {
  ResourceVault,
  type VaultJumpRequest,
  type VaultSection,
} from './components/vault/ResourceVault';
import { TopicalsWorksheetBuilder } from './components/vault/TopicalsWorksheetBuilder';
import { TopicalPdfViewerPage } from './components/vault/TopicalPdfViewerPage';
import { SyllabusWorkspace } from './components/syllabus/SyllabusWorkspace';
import {
  MarkSchemeDecoder,
  type DecoderPrefill,
} from './components/decoder/MarkSchemeDecoder';
import { DailyBlitz } from './components/games/DailyBlitz';
import { type QuickDrillId } from './components/games/QuickDrills';
import { ToolStudio } from './components/studio/ToolStudio';
import { getTopicById } from './data/subjects';
import type {
  MicroTool,
  PaperQuestion,
  PastPaper,
  RecentLocalPdf,
  SubjectCode,
  WorkspaceId,
  WorkspaceState,
} from './types/caie';
import {
  recordCambrillionCompletion,
  recordDecoderResult,
  recordPaperCompletion,
  updateWeakTopicStats,
  type CambrillionCompletionMeta,
} from './utils/caieLogic';
import { upsertRecentLocalPdf } from './utils/pdfParser';
import { storageAdapter } from './utils/storage';

const EMPTY_RECENT_PDFS: RecentLocalPdf[] = [];
const EMPTY_SCRATCHPADS: Record<string, string> = {};
const VALID_SUBJECTS: ReadonlySet<SubjectCode> = new Set(['9701', '9702', '9708', '9709']);
const VALID_WORKSPACES: ReadonlySet<WorkspaceId> = new Set([
  'vault',
  'syllabus',
  'topicals',
  'decoder',
  'studio',
  'blitz',
]);

interface ParsedUrlState {
  hasTab: boolean;
  workspace: WorkspaceId | null;
  subject: SubjectCode | null;
  topicId: string | null;
  view: string | null;
  pdfId: string | null;
}

function parseUrlParams(): ParsedUrlState {
  if (typeof window === 'undefined') {
    return { hasTab: false, workspace: null, subject: null, topicId: null, view: null, pdfId: null };
  }
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view');
  const rawId = params.get('id');
  const rawTab = params.get('tab') as WorkspaceId | null;
  const rawSubject = params.get('subject') as SubjectCode | null;
  const rawTopic = params.get('topic');
  const workspace = rawTab && VALID_WORKSPACES.has(rawTab) ? rawTab : null;
  const validTopic = rawTopic ? getTopicById(rawTopic) : undefined;
  const subject =
    validTopic?.subject ??
    (rawSubject && VALID_SUBJECTS.has(rawSubject) ? rawSubject : null);
  return {
    hasTab: workspace !== null,
    workspace,
    subject,
    topicId: validTopic ? validTopic.id : null,
    view: rawView,
    pdfId: rawId,
  };
}

function buildUrlForState(opts: {
  showHero: boolean;
  workspace: WorkspaceId;
  subject: SubjectCode;
  topicId: string | null;
}): string {
  const params = new URLSearchParams();
  if (!opts.showHero) {
    params.set('tab', opts.workspace);
    if (opts.workspace === 'syllabus' || opts.workspace === 'topicals') {
      params.set('subject', opts.subject);
      if (opts.topicId) {
        params.set('topic', opts.topicId);
      }
    }
  }
  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

function pushAppUrl(opts: {
  showHero: boolean;
  workspace: WorkspaceId;
  subject: SubjectCode;
  topicId: string | null;
}) {
  if (typeof window === 'undefined') return;
  const nextUrl = buildUrlForState(opts);
  const currentUrl = `${window.location.pathname}${window.location.search}`;
  if (nextUrl !== currentUrl) {
    window.history.pushState(null, '', nextUrl);
  }
}

export default function App() {
  const initialUrlRef = useRef<ParsedUrlState | null>(null);
  if (initialUrlRef.current === null) {
    initialUrlRef.current = parseUrlParams();
  }
  const initialUrl = initialUrlRef.current;

  const [state, setState] = useState<WorkspaceState>(() => {
    const loaded = storageAdapter.load();
    return {
      ...loaded,
      activeSubject: initialUrl.subject ?? loaded.activeSubject,
      activeWorkspace: initialUrl.workspace ?? loaded.activeWorkspace,
    };
  });
  const [isTopicalPdfView, setIsTopicalPdfView] = useState<boolean>(
    initialUrl.view === 'topical-pdf'
  );
  const [topicalPdfId, setTopicalPdfId] = useState<string>(
    initialUrl.view === 'topical-pdf' ? initialUrl.pdfId ?? '' : ''
  );
  const [showHero, setShowHero] = useState<boolean>(
    !initialUrl.hasTab && initialUrl.view !== 'topical-pdf'
  );
  const [selectedSyllabusTopicId, setSelectedSyllabusTopicId] = useState<string | null>(
    initialUrl.workspace === 'syllabus' ? initialUrl.topicId : null
  );
  const [pendingPdfFiles, setPendingPdfFiles] = useState<File[] | null>(null);
  const [decoderPrefillReq, setDecoderPrefillReq] = useState<{
    prefill: DecoderPrefill;
    reqId: number;
  } | null>(null);
  const [vaultJumpReq, setVaultJumpReq] = useState<VaultJumpRequest | null>(null);
  const [topicalsJumpReq, setTopicalsJumpReq] = useState<{ topicId: string; reqId: number } | null>(() =>
    initialUrl.workspace === 'topicals' && initialUrl.topicId
      ? { topicId: initialUrl.topicId, reqId: 1 }
      : null
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [packJump, setPackJump] = useState<{ id: string; req: number } | null>(null);
  const [drillJump, setDrillJump] = useState<{ id: QuickDrillId; req: number } | null>(null);
  const [studioViewJump, setStudioViewJump] = useState<{
    view: 'overview' | 'timetable';
    req: number;
  } | null>(null);
  const [lastStudyWorkspace, setLastStudyWorkspace] = useState<Exclude<WorkspaceId, 'blitz'>>(
    initialUrl.workspace && initialUrl.workspace !== 'blitz' ? initialUrl.workspace : 'vault'
  );
  const [visitedWorkspaces, setVisitedWorkspaces] = useState<
    Record<Exclude<WorkspaceId, 'blitz'>, boolean>
  >({
    vault: initialUrl.workspace === 'vault',
    syllabus: initialUrl.workspace === 'syllabus',
    topicals: initialUrl.workspace === 'topicals',
    decoder: initialUrl.workspace === 'decoder',
    studio: initialUrl.workspace === 'studio',
  });
  const prefillSeqRef = useRef(0);
  const vaultJumpSeqRef = useRef(0);
  const topicalsJumpSeqRef = useRef(initialUrl.workspace === 'topicals' && initialUrl.topicId ? 1 : 0);
  const prefersReducedMotion = useReducedMotion();
  const cambrillionActive = !showHero && state.activeWorkspace === 'blitz';
  const underlyingWorkspace: Exclude<WorkspaceId, 'blitz'> =
    state.activeWorkspace === 'blitz' ? lastStudyWorkspace : state.activeWorkspace;
  const isVaultActive = !showHero && !cambrillionActive && underlyingWorkspace === 'vault';
  const isSyllabusActive = !showHero && !cambrillionActive && underlyingWorkspace === 'syllabus';
  const isTopicalsActive = !showHero && !cambrillionActive && underlyingWorkspace === 'topicals';
  const isDecoderActive = !showHero && !cambrillionActive && underlyingWorkspace === 'decoder';
  const isStudioActive = !showHero && !cambrillionActive && underlyingWorkspace === 'studio';

  useEffect(() => {
    if (showHero) return;
    setVisitedWorkspaces((prev) =>
      prev[underlyingWorkspace] ? prev : { ...prev, [underlyingWorkspace]: true }
    );
  }, [showHero, underlyingWorkspace]);

  // Sync browser Back / Forward navigation with URL query parameters
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseUrlParams();
      if (parsed.view === 'topical-pdf') {
        setIsTopicalPdfView(true);
        setTopicalPdfId(parsed.pdfId ?? '');
        setShowHero(false);
        return;
      }
      setIsTopicalPdfView(false);
      setTopicalPdfId('');
      if (!parsed.hasTab || !parsed.workspace) {
        setShowHero(true);
        setSelectedSyllabusTopicId(null);
        return;
      }
      setShowHero(false);
      if (parsed.workspace !== 'blitz') {
        setLastStudyWorkspace(parsed.workspace);
      }
      setSelectedSyllabusTopicId(
        parsed.workspace === 'syllabus' ? parsed.topicId : null
      );
      if (parsed.workspace === 'topicals' && parsed.topicId) {
        topicalsJumpSeqRef.current += 1;
        setTopicalsJumpReq({ topicId: parsed.topicId, reqId: topicalsJumpSeqRef.current });
      }
      setState((prev) => ({
        ...prev,
        activeSubject: parsed.subject ?? prev.activeSubject,
        activeWorkspace: parsed.workspace!,
      }));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd+K / Ctrl+K Spotlight shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isFirstThemeSyncRef = useRef(true);
  const themeRaf1Ref = useRef<number | null>(null);
  const themeRaf2Ref = useRef<number | null>(null);

  // Sync theme class with <html class="dark"> for Tailwind v4 @custom-variant dark
  // Disable CSS transitions for two animation frames on theme switches to avoid a 3,000+ node transition storm
  useEffect(() => {
    const root = document.documentElement;
    if (themeRaf1Ref.current !== null) {
      cancelAnimationFrame(themeRaf1Ref.current);
      themeRaf1Ref.current = null;
    }
    if (themeRaf2Ref.current !== null) {
      cancelAnimationFrame(themeRaf2Ref.current);
      themeRaf2Ref.current = null;
    }

    if (isFirstThemeSyncRef.current) {
      isFirstThemeSyncRef.current = false;
      root.classList.toggle('dark', state.theme === 'dark');
      return;
    }

    root.classList.add('theme-switching');
    root.classList.toggle('dark', state.theme === 'dark');

    themeRaf1Ref.current = requestAnimationFrame(() => {
      themeRaf1Ref.current = null;
      themeRaf2Ref.current = requestAnimationFrame(() => {
        themeRaf2Ref.current = null;
        root.classList.remove('theme-switching');
      });
    });

    return () => {
      if (themeRaf1Ref.current !== null) {
        cancelAnimationFrame(themeRaf1Ref.current);
        themeRaf1Ref.current = null;
      }
      if (themeRaf2Ref.current !== null) {
        cancelAnimationFrame(themeRaf2Ref.current);
        themeRaf2Ref.current = null;
      }
    };
  }, [state.theme]);

  // Persist workspace state to localStorage once the user enters the app
  // (keeps first-time visitors on Hero until they engage; returning users bypass hero automatically)
  useEffect(() => {
    if (!showHero) {
      storageAdapter.save(state);
    }
  }, [state, showHero]);

  const triggerDecoderPrefill = useCallback((prefill: DecoderPrefill) => {
    prefillSeqRef.current += 1;
    setDecoderPrefillReq({ prefill, reqId: prefillSeqRef.current });
  }, []);

  const triggerVaultJump = useCallback(
    (opts: { section?: VaultSection; openLocalPdfModal?: boolean }) => {
      vaultJumpSeqRef.current += 1;
      setVaultJumpReq({
        section: opts.section,
        openLocalPdfModal: opts.openLocalPdfModal,
        reqId: vaultJumpSeqRef.current,
      });
    },
    []
  );

  const triggerTopicalsJump = useCallback((topicId: string) => {
    topicalsJumpSeqRef.current += 1;
    setTopicalsJumpReq({ topicId, reqId: topicalsJumpSeqRef.current });
  }, []);

  const handleSelectSubject = useCallback(
    (code: SubjectCode) => {
      setSelectedSyllabusTopicId(null);
      if (!showHero && (state.activeWorkspace === 'syllabus' || state.activeWorkspace === 'topicals')) {
        pushAppUrl({
          showHero: false,
          workspace: state.activeWorkspace,
          subject: code,
          topicId: null,
        });
      }
      setState((prev) => ({ ...prev, activeSubject: code }));
    },
    [showHero, state.activeWorkspace]
  );

  const handleGoHome = useCallback(() => {
    setShowHero(true);
    setSelectedSyllabusTopicId(null);
    pushAppUrl({
      showHero: true,
      workspace: state.activeWorkspace,
      subject: state.activeSubject,
      topicId: null,
    });
  }, [state.activeSubject, state.activeWorkspace]);

  const handleSelectWorkspace = useCallback(
    (ws: WorkspaceId) => {
      pushAppUrl({
        showHero: false,
        workspace: ws,
        subject: state.activeSubject,
        topicId: null,
      });
      startTransition(() => {
        setShowHero(false);
        if (ws !== 'blitz') {
          setLastStudyWorkspace(ws);
        }
        if (ws === 'syllabus') {
          setSelectedSyllabusTopicId(null);
        }
        setState((prev) => ({ ...prev, activeWorkspace: ws }));
      });
    },
    [state.activeSubject]
  );

  const handleLaunchFromHero = useCallback(
    (ws: WorkspaceId, files?: File[]) => {
      pushAppUrl({
        showHero: false,
        workspace: ws,
        subject: state.activeSubject,
        topicId: null,
      });
      startTransition(() => {
        setShowHero(false);
        if (files && files.length > 0) {
          setPendingPdfFiles(files);
        }
        if (ws !== 'blitz') {
          setLastStudyWorkspace(ws);
        }
        setSelectedSyllabusTopicId(null);
        setState((prev) => ({ ...prev, activeWorkspace: ws }));
      });
    },
    [state.activeSubject]
  );

  const handleOpenSyllabusTopic = useCallback((topicId: string) => {
    const topic = getTopicById(topicId);
    if (!topic) return;
    setShowHero(false);
    setLastStudyWorkspace('syllabus');
    setSelectedSyllabusTopicId(topic.id);
    pushAppUrl({
      showHero: false,
      workspace: 'syllabus',
      subject: topic.subject,
      topicId: topic.id,
    });
    setState((prev) => ({
      ...prev,
      activeSubject: topic.subject,
      activeWorkspace: 'syllabus',
    }));
  }, []);

  const handleSelectSyllabusTopic = useCallback(
    (topicId: string | null) => {
      if (topicId === null) {
        setSelectedSyllabusTopicId(null);
        pushAppUrl({
          showHero: false,
          workspace: 'syllabus',
          subject: state.activeSubject,
          topicId: null,
        });
        return;
      }
      handleOpenSyllabusTopic(topicId);
    },
    [handleOpenSyllabusTopic, state.activeSubject]
  );

  const handlePaletteExecute = useCallback(
    (action: PaletteAction) => {
      if (action.type === 'home') {
        setShowHero(true);
        setSelectedSyllabusTopicId(null);
        pushAppUrl({
          showHero: true,
          workspace: state.activeWorkspace,
          subject: state.activeSubject,
          topicId: null,
        });
        return;
      }
      setShowHero(false);
      if (action.type === 'workspace') {
        if (action.workspace !== 'blitz') {
          setLastStudyWorkspace(action.workspace);
        }
        setSelectedSyllabusTopicId(null);
        pushAppUrl({
          showHero: false,
          workspace: action.workspace,
          subject: state.activeSubject,
          topicId: null,
        });
        setState((prev) => ({ ...prev, activeWorkspace: action.workspace }));
        return;
      }
      if (action.type === 'topic') {
        setLastStudyWorkspace('topicals');
        setSelectedSyllabusTopicId(null);
        triggerTopicalsJump(action.topicId);
        pushAppUrl({
          showHero: false,
          workspace: 'topicals',
          subject: action.subject,
          topicId: action.topicId,
        });
        setState((prev) => ({
          ...prev,
          activeSubject: action.subject,
          activeWorkspace: 'topicals',
        }));
        return;
      }
      if (action.type === 'pack') {
        setPackJump({ id: action.packId, req: Date.now() });
        pushAppUrl({
          showHero: false,
          workspace: 'blitz',
          subject: action.subject,
          topicId: null,
        });
        setState((prev) => ({
          ...prev,
          activeSubject: action.subject,
          activeWorkspace: 'blitz',
        }));
        return;
      }
      if (action.type === 'studio_drill') {
        setLastStudyWorkspace('studio');
        setDrillJump({ id: action.drill, req: Date.now() });
        pushAppUrl({
          showHero: false,
          workspace: 'studio',
          subject: state.activeSubject,
          topicId: null,
        });
        setState((prev) => ({ ...prev, activeWorkspace: 'studio' }));
        return;
      }
      if (action.type === 'decoder_query') {
        setLastStudyWorkspace('decoder');
        triggerDecoderPrefill({
          subject: action.subject || state.activeSubject,
          paperCode: 'Spotlight Query',
          topicId: '',
          marksAvailable: 4,
          questionText: action.queryText,
          markSchemeText: '',
        });
        pushAppUrl({
          showHero: false,
          workspace: 'decoder',
          subject: action.subject || state.activeSubject,
          topicId: null,
        });
        setState((prev) => ({
          ...prev,
          activeSubject: action.subject || prev.activeSubject,
          activeWorkspace: 'decoder',
        }));
        return;
      }
    },
    [state.activeSubject, state.activeWorkspace, triggerDecoderPrefill, triggerTopicalsJump]
  );

  const handleClearPendingPdfFiles = useCallback(() => {
    setPendingPdfFiles(null);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const handleToggleBookmark = useCallback((paperId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedPaperIds.includes(paperId);
      return {
        ...prev,
        bookmarkedPaperIds: exists
          ? prev.bookmarkedPaperIds.filter((id) => id !== paperId)
          : [...prev.bookmarkedPaperIds, paperId],
      };
    });
  }, []);

  const handleSendToDecoder = useCallback(
    (question: PaperQuestion, paper: PastPaper) => {
      const msSummary = question.markScheme
        .map((m) => `${m.code}: ${m.criterion}`)
        .join(' ');
      setLastStudyWorkspace('decoder');
      triggerDecoderPrefill({
        subject: paper.subject,
        paperCode: `${paper.paperCode} ${question.number}`,
        topicId: question.topicId,
        marksAvailable: question.marks,
        questionText: question.prompt,
        markSchemeText: msSummary,
      });
      setState((prev) => ({
        ...prev,
        activeSubject: paper.subject,
        activeWorkspace: 'decoder',
      }));
    },
    [triggerDecoderPrefill]
  );

  const handleOpenDecoderPrefill = useCallback(
    (prefill: DecoderPrefill) => {
      setLastStudyWorkspace('decoder');
      triggerDecoderPrefill(prefill);
      pushAppUrl({
        showHero: false,
        workspace: 'decoder',
        subject: prefill.subject,
        topicId: null,
      });
      setState((prev) => ({
        ...prev,
        activeSubject: prefill.subject,
        activeWorkspace: 'decoder',
      }));
    },
    [triggerDecoderPrefill]
  );

  const handleLogRecentPdf = useCallback((entry: RecentLocalPdf) => {
    setState((prev) => ({
      ...prev,
      recentLocalPdfs: upsertRecentLocalPdf(prev.recentLocalPdfs ?? [], entry),
    }));
  }, []);

  const handleClearRecentPdfs = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recentLocalPdfs: [],
    }));
  }, []);

  const handleSaveLocalPdfScratchpad = useCallback((paperKey: string, text: string) => {
    setState((prev) => ({
      ...prev,
      localPdfScratchpads: {
        ...(prev.localPdfScratchpads ?? {}),
        [paperKey]: text,
      },
    }));
  }, []);

  const handlePaperCompleted = useCallback((paperId: string) => {
    setState((prev) => recordPaperCompletion(prev, paperId));
  }, []);

  const handleRecordDecoderResult = useCallback(
    (
      topicId: string,
      subject: SubjectCode,
      marksEarned: number,
      marksAvailable: number
    ) => {
      setState((prev) =>
        recordDecoderResult(prev, {
          topicId,
          subject,
          marksEarned,
          marksAvailable,
        })
      );
    },
    []
  );

  const handleCompleteCambrillion = useCallback(
    (totalScore: number, xpEarned: number, meta?: CambrillionCompletionMeta) => {
      setState((prev) => recordCambrillionCompletion(prev, totalScore, xpEarned, meta));
    },
    []
  );

  const handleRecordSingleAttempt = useCallback(
    (topicId: string, subject: SubjectCode, correct: boolean, xpDelta: number) => {
      setState((prev) => ({
        ...prev,
        totalXp: prev.totalXp + xpDelta,
        weakTopics: updateWeakTopicStats(
          prev.weakTopics,
          topicId,
          subject,
          correct ? 1 : 0,
          1
        ),
      }));
    },
    []
  );

  const handleUpdateThresholdBest = useCallback((streak: number) => {
    setState((prev) => ({
      ...prev,
      thresholdBestStreak: Math.max(prev.thresholdBestStreak, streak),
    }));
  }, []);

  const handleAddCustomTool = useCallback((tool: MicroTool) => {
    setState((prev) => ({
      ...prev,
      customTools: [tool, ...prev.customTools],
    }));
  }, []);

  const handleDeleteCustomTool = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customTools: prev.customTools.filter((t) => t.id !== id),
    }));
  }, []);

  const handleOpenTopicals = useCallback(
    (topicId: string) => {
      const topic = getTopicById(topicId);
      const subject = topic ? topic.subject : state.activeSubject;
      setShowHero(false);
      setLastStudyWorkspace('topicals');
      setSelectedSyllabusTopicId(null);
      triggerTopicalsJump(topicId);
      pushAppUrl({
        showHero: false,
        workspace: 'topicals',
        subject,
        topicId,
      });
      setState((prev) => ({
        ...prev,
        activeSubject: subject,
        activeWorkspace: 'topicals',
      }));
    },
    [state.activeSubject, triggerTopicalsJump]
  );

  const handleOpenPaperBankInVault = useCallback(
    (subject: SubjectCode) => {
      setShowHero(false);
      setLastStudyWorkspace('vault');
      setSelectedSyllabusTopicId(null);
      triggerVaultJump({ section: 'paperbank' });
      pushAppUrl({
        showHero: false,
        workspace: 'vault',
        subject,
        topicId: null,
      });
      setState((prev) => ({
        ...prev,
        activeSubject: subject,
        activeWorkspace: 'vault',
      }));
    },
    [triggerVaultJump]
  );

  const handleOpenTimetableFromHero = useCallback(() => {
    setStudioViewJump({ view: 'timetable', req: Date.now() });
    handleLaunchFromHero('studio');
  }, [handleLaunchFromHero]);

  const handleLaunchCambrillionPack = useCallback((packId: string, subject: SubjectCode) => {
    setPackJump({ id: packId, req: Date.now() });
    pushAppUrl({
      showHero: false,
      workspace: 'blitz',
      subject,
      topicId: null,
    });
    setState((prev) => ({
      ...prev,
      activeSubject: subject,
      activeWorkspace: 'blitz',
    }));
  }, []);

  if (isTopicalPdfView) {
    return (
      <TopicalPdfViewerPage
        pdfId={topicalPdfId}
        theme={state.theme}
        onToggleTheme={handleToggleTheme}
        onBackToTopicals={() => {
          setIsTopicalPdfView(false);
          setTopicalPdfId('');
          setShowHero(false);
          setLastStudyWorkspace('topicals');
          pushAppUrl({
            showHero: false,
            workspace: 'topicals',
            subject: state.activeSubject,
            topicId: null,
          });
          setState((prev) => ({ ...prev, activeWorkspace: 'topicals' }));
        }}
      />
    );
  }

  return (
    <div
      className={`relative min-h-[100dvh] overflow-x-clip flex flex-col transition-colors duration-200 ${
        showHero
          ? 'bg-white text-[#1D1D1F] dark:bg-[#0D0D10] dark:text-[#F5F5F7]'
          : underlyingWorkspace === 'syllabus'
            ? 'bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#000000] dark:text-[#F5F5F7]'
            : 'lg:h-[100dvh] lg:overflow-hidden bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#000000] dark:text-[#F5F5F7]'
      }`}
    >
      {/* Subtle luminous ambient depth mesh so Liquid Glass surfaces refract real color (skipped under Home showcase & opaque Cambrillion portal) */}
      {!showHero && !(!showHero && state.activeWorkspace === 'blitz') && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-32 left-[14%] h-[520px] w-[620px] rounded-full opacity-[0.42] dark:opacity-[0.18]"
            style={{
              background:
                'radial-gradient(circle, rgba(0,113,227,0.28) 0%, rgba(100,210,255,0.14) 38%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-[28%] right-[6%] h-[460px] w-[520px] rounded-full opacity-[0.28] dark:opacity-[0.14]"
            style={{
              background:
                'radial-gradient(circle, rgba(191,90,242,0.24) 0%, rgba(94,92,230,0.13) 40%, transparent 72%)',
            }}
          />
          <div
            className="absolute -bottom-36 left-[28%] h-[420px] w-[580px] rounded-full opacity-[0.26] dark:opacity-[0.12]"
            style={{
              background:
                'radial-gradient(circle, rgba(52,199,89,0.2) 0%, rgba(100,210,255,0.13) 42%, transparent 72%)',
            }}
          />
        </div>
      )}

      <div
        aria-hidden={cambrillionActive || undefined}
        inert={cambrillionActive || undefined}
        className="shrink-0"
      >
        <TopNav
          activeWorkspace={underlyingWorkspace}
          theme={state.theme}
          streakDays={state.streakDays}
          heroMode={showHero}
          onGoHome={handleGoHome}
          onLaunchApp={() => handleLaunchFromHero('blitz')}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onSelectWorkspace={handleSelectWorkspace}
          onToggleTheme={handleToggleTheme}
        />
      </div>

      <main
        aria-hidden={cambrillionActive || undefined}
        inert={cambrillionActive || undefined}
        className={`relative flex-1 min-h-0 w-full flex flex-col ${
          showHero
            ? 'z-10 max-w-none px-0 py-0'
            : 'z-10 max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-5'
        }`}
      >
        {showHero ? (
          <div className="flex-1 min-h-0 flex flex-col animate-workspace-enter">
            <HeroLandingView
              activeSubject={state.activeSubject}
              onSelectSubject={handleSelectSubject}
              onOpenWorkspace={() => {
                triggerVaultJump({ section: 'paperbank' });
                handleLaunchFromHero('vault');
              }}
              onOpenSyllabus={() => handleLaunchFromHero('syllabus')}
              onOpenVaultSection={(section) => {
                triggerVaultJump({ section });
                handleLaunchFromHero('vault');
              }}
              onOpenTopicals={() => handleLaunchFromHero('topicals')}
              onOpenDecoder={() => handleLaunchFromHero('decoder')}
              onOpenTimetable={handleOpenTimetableFromHero}
              onPlayCambrillion={() => handleLaunchFromHero('blitz')}
              onDropPdfFiles={(files) => {
                triggerVaultJump({ section: 'local_pdf', openLocalPdfModal: true });
                handleLaunchFromHero('vault', files);
              }}
              onOpenCommandPalette={() => setPaletteOpen(true)}
            />
          </div>
        ) : (
          <>
            {(visitedWorkspaces.vault || underlyingWorkspace === 'vault') && (
              <div
                aria-hidden={!isVaultActive || undefined}
                inert={!isVaultActive || undefined}
                className={
                  underlyingWorkspace === 'vault'
                    ? 'flex-1 min-h-0 flex flex-col animate-workspace-enter'
                    : 'hidden'
                }
              >
                <ResourceVault
                  activeSubject={state.activeSubject}
                  isActive={isVaultActive}
                  onSelectSubject={handleSelectSubject}
                  bookmarkedPaperIds={state.bookmarkedPaperIds}
                  recentLocalPdfs={state.recentLocalPdfs ?? EMPTY_RECENT_PDFS}
                  localPdfScratchpads={state.localPdfScratchpads ?? EMPTY_SCRATCHPADS}
                  jumpRequest={vaultJumpReq}
                  initialLocalPdfFiles={pendingPdfFiles}
                  onClearInitialLocalPdfFiles={handleClearPendingPdfFiles}
                  onToggleBookmark={handleToggleBookmark}
                  onSendToDecoder={handleSendToDecoder}
                  onOpenDecoderPrefill={handleOpenDecoderPrefill}
                  onLogRecentPdf={handleLogRecentPdf}
                  onClearRecentPdfs={handleClearRecentPdfs}
                  onSaveLocalPdfScratchpad={handleSaveLocalPdfScratchpad}
                  onRecordWeakTopic={handleRecordDecoderResult}
                  onPaperCompleted={handlePaperCompleted}
                />
              </div>
            )}

            {(visitedWorkspaces.syllabus || underlyingWorkspace === 'syllabus') && (
              <div
                aria-hidden={!isSyllabusActive || undefined}
                inert={!isSyllabusActive || undefined}
                className={
                  underlyingWorkspace === 'syllabus'
                    ? 'flex-1 min-h-0 flex flex-col animate-workspace-enter'
                    : 'hidden'
                }
              >
                <SyllabusWorkspace
                  activeSubject={state.activeSubject}
                  selectedTopicId={selectedSyllabusTopicId}
                  onSelectSubject={handleSelectSubject}
                  onSelectTopic={handleSelectSyllabusTopic}
                  onOpenDecoderPrefill={handleOpenDecoderPrefill}
                  onLaunchCambrillionPack={handleLaunchCambrillionPack}
                  onOpenTopicals={handleOpenTopicals}
                />
              </div>
            )}

            {(visitedWorkspaces.topicals || underlyingWorkspace === 'topicals') && (
              <div
                aria-hidden={!isTopicalsActive || undefined}
                inert={!isTopicalsActive || undefined}
                className={
                  underlyingWorkspace === 'topicals'
                    ? 'flex-1 min-h-0 flex flex-col animate-workspace-enter'
                    : 'hidden'
                }
              >
                <TopicalsWorksheetBuilder
                  activeSubject={state.activeSubject}
                  onSelectSubject={handleSelectSubject}
                  jumpTopicId={topicalsJumpReq?.topicId ?? null}
                  jumpReqId={topicalsJumpReq?.reqId ?? 0}
                  onSwitchToAnnotated={() => {
                    setLastStudyWorkspace('vault');
                    triggerVaultJump({ section: 'paperbank' });
                    pushAppUrl({
                      showHero: false,
                      workspace: 'vault',
                      subject: state.activeSubject,
                      topicId: null,
                    });
                    setState((prev) => ({ ...prev, activeWorkspace: 'vault' }));
                  }}
                  onOpenSyllabusTopic={handleOpenSyllabusTopic}
                />
              </div>
            )}

            {(visitedWorkspaces.decoder || underlyingWorkspace === 'decoder') && (
              <div
                aria-hidden={!isDecoderActive || undefined}
                inert={!isDecoderActive || undefined}
                className={
                  underlyingWorkspace === 'decoder'
                    ? 'flex-1 min-h-0 flex flex-col animate-workspace-enter'
                    : 'hidden'
                }
              >
                <MarkSchemeDecoder
                  activeSubject={state.activeSubject}
                  isActive={isDecoderActive}
                  prefill={decoderPrefillReq?.prefill ?? null}
                  prefillRequestId={decoderPrefillReq?.reqId ?? 0}
                  onClearPrefill={() => setDecoderPrefillReq(null)}
                  onRecordResult={handleRecordDecoderResult}
                  onOpenLocalPdf={() => {
                    setLastStudyWorkspace('vault');
                    triggerVaultJump({ section: 'local_pdf', openLocalPdfModal: true });
                    setState((prev) => ({ ...prev, activeWorkspace: 'vault' }));
                  }}
                />
              </div>
            )}

            {(visitedWorkspaces.studio || underlyingWorkspace === 'studio') && (
              <div
                aria-hidden={!isStudioActive || undefined}
                inert={!isStudioActive || undefined}
                className={
                  underlyingWorkspace === 'studio'
                    ? 'flex-1 min-h-0 flex flex-col animate-workspace-enter'
                    : 'hidden'
                }
              >
                <ToolStudio
                  isActive={isStudioActive}
                  activeSubject={state.activeSubject}
                  customTools={state.customTools}
                  weakTopics={state.weakTopics}
                  streakDays={state.streakDays}
                  thresholdBestStreak={state.thresholdBestStreak}
                  initialDrill={drillJump?.id ?? null}
                  drillRequestId={drillJump?.req}
                  onClearInitialDrill={() => setDrillJump(null)}
                  initialView={studioViewJump?.view ?? null}
                  viewRequestId={studioViewJump?.req}
                  onClearInitialView={() => setStudioViewJump(null)}
                  onAddCustomTool={handleAddCustomTool}
                  onDeleteCustomTool={handleDeleteCustomTool}
                  onOpenTopicalInVault={handleOpenTopicals}
                  onOpenPaperBankInVault={handleOpenPaperBankInVault}
                  onOpenSyllabusTopic={handleOpenSyllabusTopic}
                  onRecordSingleAttempt={handleRecordSingleAttempt}
                  onUpdateThresholdBest={handleUpdateThresholdBest}
                />
              </div>
            )}
          </>
        )}
      </main>

      <AnimatePresence>
        {cambrillionActive && (
          <motion.div
            key="cambrillion-portal-transition"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
            }
            className="fixed inset-0 z-50 origin-center will-change-transform"
          >
            <DailyBlitz
              activeSubject={state.activeSubject}
              streakDays={state.streakDays}
              totalXp={state.totalXp}
              krillionBestScore={state.cambrillionBestScore ?? null}
              initialPackId={packJump?.id}
              packRequestId={packJump?.req}
              exitLabel={
                lastStudyWorkspace === 'syllabus'
                  ? 'Syllabus'
                  : lastStudyWorkspace === 'topicals'
                    ? 'Topicals'
                    : lastStudyWorkspace === 'decoder'
                      ? 'Decoder'
                      : lastStudyWorkspace === 'studio'
                        ? 'Studio'
                        : 'Vault'
              }
              onSelectSubject={handleSelectSubject}
              onExitPortal={() => handleSelectWorkspace(lastStudyWorkspace)}
              onCompleteCambrillion={handleCompleteCambrillion}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={handlePaletteExecute}
      />
    </div>
  );
}
