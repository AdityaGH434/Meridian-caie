import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TopNav } from './components/layout/TopNav';
import {
  CommandPalette,
  type PaletteAction,
} from './components/layout/CommandPalette';
import { HeroLandingView } from './components/home/HeroLandingView';
import { ResourceVault, type VaultSection } from './components/vault/ResourceVault';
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
import { updateWeakTopicStats } from './utils/caieLogic';
import { upsertRecentLocalPdf } from './utils/pdfParser';
import { storageAdapter } from './utils/storage';

export default function App() {
  const [state, setState] = useState<WorkspaceState>(() => storageAdapter.load());
  const [showHero, setShowHero] = useState<boolean>(true);
  const [pendingPdfFiles, setPendingPdfFiles] = useState<File[] | null>(null);
  const [decoderPrefill, setDecoderPrefill] = useState<DecoderPrefill | null>(null);
  const [vaultTopicPreset, setVaultTopicPreset] = useState<string | undefined>(undefined);
  const [vaultSectionPreset, setVaultSectionPreset] = useState<VaultSection | undefined>(undefined);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [packJump, setPackJump] = useState<{ id: string; req: number } | null>(null);
  const [drillJump, setDrillJump] = useState<{ id: QuickDrillId; req: number } | null>(null);
  const [lastStudyWorkspace, setLastStudyWorkspace] = useState<Exclude<WorkspaceId, 'blitz'>>('vault');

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

  // Sync theme class with <html class="dark"> for Tailwind v4 @custom-variant dark
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist workspace state to localStorage once the user enters the app
  // (keeps first-time visitors on Hero until they engage; returning users bypass hero automatically)
  useEffect(() => {
    if (!showHero) {
      storageAdapter.save(state);
    }
  }, [state, showHero]);

  const handleSelectSubject = useCallback((code: SubjectCode) => {
    setVaultTopicPreset(undefined);
    setState((prev) => ({ ...prev, activeSubject: code }));
  }, []);

  const handleGoHome = useCallback(() => {
    setShowHero(true);
  }, []);

  const handleSelectWorkspace = useCallback((ws: WorkspaceId) => {
    setShowHero(false);
    if (ws !== 'vault') {
      setVaultTopicPreset(undefined);
      setVaultSectionPreset(undefined);
    }
    if (ws !== 'blitz') {
      setLastStudyWorkspace(ws);
    }
    setState((prev) => ({ ...prev, activeWorkspace: ws }));
  }, []);

  const handleLaunchFromHero = useCallback((ws: WorkspaceId, files?: File[]) => {
    setShowHero(false);
    if (files && files.length > 0) {
      setPendingPdfFiles(files);
    }
    setState((prev) => ({ ...prev, activeWorkspace: ws }));
  }, []);

  const handlePaletteExecute = useCallback((action: PaletteAction) => {
    if (action.type === 'home') {
      setShowHero(true);
      return;
    }
    setShowHero(false);
    if (action.type === 'workspace') {
      if (action.workspace !== 'vault') {
        setVaultTopicPreset(undefined);
        setVaultSectionPreset(undefined);
      }
      setState((prev) => ({ ...prev, activeWorkspace: action.workspace }));
      return;
    }
    if (action.type === 'topic') {
      setVaultTopicPreset(action.topicId);
      setVaultSectionPreset('topicals');
      setState((prev) => ({
        ...prev,
        activeSubject: action.subject,
        activeWorkspace: 'vault',
      }));
      return;
    }
    if (action.type === 'pack') {
      setPackJump({ id: action.packId, req: Date.now() });
      setState((prev) => ({
        ...prev,
        activeSubject: action.subject,
        activeWorkspace: 'blitz',
      }));
      return;
    }
    if (action.type === 'studio_drill') {
      setDrillJump({ id: action.drill, req: Date.now() });
      setState((prev) => ({ ...prev, activeWorkspace: 'studio' }));
      return;
    }
    if (action.type === 'decoder_query') {
      setDecoderPrefill({
        subject: action.subject || state.activeSubject,
        paperCode: 'Spotlight Query',
        topicId: '',
        marksAvailable: 4,
        questionText: action.queryText,
        markSchemeText: '',
      });
      setState((prev) => ({
        ...prev,
        activeSubject: action.subject || prev.activeSubject,
        activeWorkspace: 'decoder',
      }));
      return;
    }
  }, []);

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

  const handleSendToDecoder = useCallback((question: PaperQuestion, paper: PastPaper) => {
    const msSummary = question.markScheme
      .map((m) => `${m.code}: ${m.criterion}`)
      .join(' ');
    setDecoderPrefill({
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
  }, []);

  const handleOpenDecoderPrefill = useCallback((prefill: DecoderPrefill) => {
    setDecoderPrefill(prefill);
    setState((prev) => ({
      ...prev,
      activeSubject: prefill.subject,
      activeWorkspace: 'decoder',
    }));
  }, []);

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

  const handleRecordDecoderResult = useCallback(
    (
      topicId: string,
      subject: SubjectCode,
      marksEarned: number,
      marksAvailable: number
    ) => {
      setState((prev) => ({
        ...prev,
        totalXp: prev.totalXp + marksEarned * 15,
        weakTopics: updateWeakTopicStats(
          prev.weakTopics,
          topicId,
          subject,
          marksEarned,
          marksAvailable
        ),
      }));
    },
    []
  );

  const handleCompleteCambrillion = useCallback(
    (totalScore: number, xpEarned: number) => {
      setState((prev) => ({
        ...prev,
        totalXp: prev.totalXp + xpEarned,
        cambrillionBestScore:
          prev.cambrillionBestScore == null
            ? totalScore
            : Math.max(prev.cambrillionBestScore, totalScore),
      }));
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

  const handleOpenTopicalInVault = useCallback((topicId: string) => {
    const topic = getTopicById(topicId);
    setVaultTopicPreset(topicId);
    setVaultSectionPreset('topicals');
    setState((prev) => ({
      ...prev,
      activeSubject: topic ? topic.subject : prev.activeSubject,
      activeWorkspace: 'vault',
    }));
  }, []);

  const handleLaunchCambrillionPack = useCallback((packId: string, subject: SubjectCode) => {
    setPackJump({ id: packId, req: Date.now() });
    setState((prev) => ({
      ...prev,
      activeSubject: subject,
      activeWorkspace: 'blitz',
    }));
  }, []);

  return (
    <div className="relative min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden overflow-x-hidden flex flex-col bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#000000] dark:text-[#F5F5F7] transition-colors duration-200">
      {/* Subtle luminous ambient depth mesh so Liquid Glass surfaces refract real color (skipped under opaque Cambrillion portal) */}
      {!(!showHero && state.activeWorkspace === 'blitz') && (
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

      {!(!showHero && state.activeWorkspace === 'blitz') && (
        <TopNav
          activeSubject={state.activeSubject}
          activeWorkspace={state.activeWorkspace}
          theme={state.theme}
          streakDays={state.streakDays}
          heroMode={showHero}
          onGoHome={handleGoHome}
          onLaunchApp={() => handleLaunchFromHero('blitz')}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onSelectSubject={handleSelectSubject}
          onSelectWorkspace={handleSelectWorkspace}
          onToggleTheme={handleToggleTheme}
        />
      )}

      <main
        className={`relative flex-1 min-h-0 w-full max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col ${
          !showHero && state.activeWorkspace === 'blitz'
            ? 'z-50 pt-2 pb-3 xl:py-5 max-[1024px]:pt-2 max-[1024px]:pb-2'
            : 'z-10 py-4 sm:py-5'
        }`}
      >
        {!showHero && state.activeWorkspace === 'blitz' ? (
          <DailyBlitz
            activeSubject={state.activeSubject}
            streakDays={state.streakDays}
            totalXp={state.totalXp}
            krillionBestScore={state.cambrillionBestScore ?? null}
            initialPackId={packJump?.id}
            packRequestId={packJump?.req}
            exitLabel={
              lastStudyWorkspace === 'decoder'
                ? 'Decoder'
                : lastStudyWorkspace === 'studio'
                  ? 'Studio'
                  : 'Vault'
            }
            onSelectSubject={handleSelectSubject}
            onExitPortal={() => handleSelectWorkspace(lastStudyWorkspace)}
            onCompleteCambrillion={handleCompleteCambrillion}
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={
                showHero
                  ? 'hero-landing'
                  : `${state.activeWorkspace}-${state.activeWorkspace === 'vault' ? `${vaultSectionPreset ?? 'all'}-${vaultTopicPreset ?? 'all'}` : 'view'}`
              }
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              {showHero ? (
                <HeroLandingView
                  activeSubject={state.activeSubject}
                  onOpenWorkspace={() => {
                    setVaultTopicPreset(undefined);
                    setVaultSectionPreset('paperbank');
                    handleLaunchFromHero('vault');
                  }}
                  onOpenTopicals={() => {
                    setVaultTopicPreset(undefined);
                    setVaultSectionPreset('topicals');
                    handleLaunchFromHero('vault');
                  }}
                  onOpenDecoder={() => handleLaunchFromHero('decoder')}
                  onPlayCambrillion={() => handleLaunchFromHero('blitz')}
                  onDropPdfFiles={(files) => {
                    setVaultTopicPreset(undefined);
                    setVaultSectionPreset('local_pdf');
                    handleLaunchFromHero('vault', files);
                  }}
                  onOpenCommandPalette={() => setPaletteOpen(true)}
                />
              ) : (
                <>
                  {state.activeWorkspace === 'vault' && (
                    <ResourceVault
                      key={`${state.activeSubject}-${vaultSectionPreset ?? 'default'}-${vaultTopicPreset ?? 'default'}`}
                      activeSubject={state.activeSubject}
                      bookmarkedPaperIds={state.bookmarkedPaperIds}
                      recentLocalPdfs={state.recentLocalPdfs ?? []}
                      localPdfScratchpads={state.localPdfScratchpads ?? {}}
                      initialSection={vaultSectionPreset}
                      initialTopicId={vaultTopicPreset}
                      initialLocalPdfFiles={pendingPdfFiles}
                      onClearInitialLocalPdfFiles={handleClearPendingPdfFiles}
                      onToggleBookmark={handleToggleBookmark}
                      onSendToDecoder={handleSendToDecoder}
                      onOpenDecoderPrefill={handleOpenDecoderPrefill}
                      onLogRecentPdf={handleLogRecentPdf}
                      onClearRecentPdfs={handleClearRecentPdfs}
                      onSaveLocalPdfScratchpad={handleSaveLocalPdfScratchpad}
                      onRecordWeakTopic={handleRecordDecoderResult}
                      onLaunchCambrillionPack={handleLaunchCambrillionPack}
                    />
                  )}

                  {state.activeWorkspace === 'decoder' && (
                    <MarkSchemeDecoder
                      activeSubject={state.activeSubject}
                      prefill={decoderPrefill}
                      onClearPrefill={() => setDecoderPrefill(null)}
                      onRecordResult={handleRecordDecoderResult}
                      onOpenLocalPdf={() => {
                        setVaultTopicPreset(undefined);
                        setVaultSectionPreset('local_pdf');
                        setState((prev) => ({ ...prev, activeWorkspace: 'vault' }));
                      }}
                    />
                  )}

                  {state.activeWorkspace === 'studio' && (
                    <ToolStudio
                      activeSubject={state.activeSubject}
                      customTools={state.customTools}
                      weakTopics={state.weakTopics}
                      streakDays={state.streakDays}
                      thresholdBestStreak={state.thresholdBestStreak}
                      initialDrill={drillJump?.id ?? null}
                      drillRequestId={drillJump?.req}
                      onClearInitialDrill={() => setDrillJump(null)}
                      onAddCustomTool={handleAddCustomTool}
                      onDeleteCustomTool={handleDeleteCustomTool}
                      onOpenTopicalInVault={handleOpenTopicalInVault}
                      onOpenDecoderPrefill={handleOpenDecoderPrefill}
                      onLaunchCambrillionPack={handleLaunchCambrillionPack}
                      onRecordSingleAttempt={handleRecordSingleAttempt}
                      onUpdateThresholdBest={handleUpdateThresholdBest}
                    />
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={handlePaletteExecute}
      />
    </div>
  );
}
