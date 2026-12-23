import { useState } from 'react';
import { motion } from 'framer-motion';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode } from '../../types/caie';
import { MAX_SCORE } from '../../utils/cambrillionLogic';
import { CambrillionGame } from './CambrillionGame';
import { ShareCardModal } from './ShareCardModal';

interface DailyBlitzProps {
  activeSubject: SubjectCode;
  streakDays: number;
  totalXp: number;
  krillionBestScore: number | null;
  initialPackId?: string;
  packRequestId?: number;
  onCompleteCambrillion: (totalScore: number, xpEarned: number) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

export function DailyBlitz({
  activeSubject,
  streakDays,
  totalXp,
  krillionBestScore,
  initialPackId,
  packRequestId,
  onCompleteCambrillion,
}: DailyBlitzProps) {
  const [allSubjectsMix, setAllSubjectsMix] = useState(false);
  const [shareData, setShareData] = useState<{
    mode: string;
    scoreLabel: string;
    grid: string;
    xpEarned: number;
    customText?: string;
  } | null>(null);

  const subjectMeta = SUBJECTS[activeSubject];
  const scopeLabel = allSubjectsMix
    ? 'All Subjects'
    : `${activeSubject} ${subjectMeta.shortName}`;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 py-2">
      {/* Compact Header, Scope Toggle & Tabular Stats (no nested game-mode pills) */}
      <div className="w-full max-w-[860px] flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Cambrillion
          </h1>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D]">
            7 prompts · 25s each · Obscure syllabus answers dive deepest
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 shrink-0">
          <div className="flex items-center gap-2.5 text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
            {krillionBestScore !== null && (
              <>
                <span>
                  Best{' '}
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {krillionBestScore}/{MAX_SCORE}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-semibold text-[#0071E3] dark:text-[#0A84FF]">
              {totalXp.toLocaleString()} XP
            </span>
          </div>

          <div
            className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] border border-black/[0.04] dark:border-white/[0.06]"
            role="group"
            aria-label="Filter Cambrillion subject scope"
          >
            <button
              type="button"
              aria-pressed={!allSubjectsMix}
              onClick={() => setAllSubjectsMix(false)}
              className={`relative px-3 py-1 text-[12px] font-medium rounded-full transition-colors whitespace-nowrap tabular-nums ${
                !allSubjectsMix
                  ? 'text-[#0071E3] dark:text-[#0A84FF]'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              {!allSubjectsMix && (
                <motion.span
                  layoutId="cambrillion-scope-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">
                {activeSubject} {subjectMeta.shortName}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={allSubjectsMix}
              onClick={() => setAllSubjectsMix(true)}
              className={`relative px-3 py-1 text-[12px] font-medium rounded-full transition-colors whitespace-nowrap ${
                allSubjectsMix
                  ? 'text-[#0071E3] dark:text-[#0A84FF]'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
              }`}
            >
              {allSubjectsMix && (
                <motion.span
                  layoutId="cambrillion-scope-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C2E] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">All</span>
            </button>
          </div>
        </div>
      </div>

      {/* Centered Apple Focus Card — Cambrillion Commands the Full Stage */}
      <section className="apple-card w-full max-w-[860px] rounded-[24px] p-6 sm:p-7 lg:max-h-[calc(100vh-176px)] overflow-y-auto">
        <CambrillionGame
          activeSubject={activeSubject}
          allSubjectsMix={allSubjectsMix}
          scopeLabel={scopeLabel}
          streakDays={streakDays}
          bestScore={krillionBestScore}
          initialPackId={initialPackId}
          packRequestId={packRequestId}
          onCompleteGame={onCompleteCambrillion}
          onOpenShareCard={(customText, scoreLabel, grid, xpEarned) =>
            setShareData({
              mode: 'Cambrillion',
              scoreLabel,
              grid,
              xpEarned,
              customText,
            })
          }
        />
      </section>

      {shareData && (
        <ShareCardModal
          mode={shareData.mode}
          scoreLabel={shareData.scoreLabel}
          grid={shareData.grid}
          xpEarned={shareData.xpEarned}
          streakDays={streakDays}
          customText={shareData.customText}
          onClose={() => setShareData(null)}
        />
      )}
    </div>
  );
}
