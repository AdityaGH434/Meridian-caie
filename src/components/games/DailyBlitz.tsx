import { useState } from 'react';
import type { SubjectCode } from '../../types/caie';
import type { CambrillionCompletionMeta } from '../../utils/caieLogic';
import { CambrillionPortal } from './CambrillionPortal';
import { ShareCardModal } from './ShareCardModal';

interface DailyBlitzProps {
  activeSubject: SubjectCode;
  streakDays: number;
  totalXp: number;
  krillionBestScore: number | null;
  initialPackId?: string;
  packRequestId?: number;
  exitLabel?: string;
  onSelectSubject: (code: SubjectCode) => void;
  onExitPortal: () => void;
  onCompleteCambrillion: (
    totalScore: number,
    xpEarned: number,
    meta?: CambrillionCompletionMeta
  ) => void;
}

export function DailyBlitz({
  activeSubject,
  streakDays,
  totalXp,
  krillionBestScore,
  initialPackId,
  packRequestId,
  exitLabel = 'Vault',
  onSelectSubject,
  onExitPortal,
  onCompleteCambrillion,
}: DailyBlitzProps) {
  const [shareData, setShareData] = useState<{
    mode: string;
    scoreLabel: string;
    grid: string;
    xpEarned: number;
    customText?: string;
  } | null>(null);

  return (
    <>
      <CambrillionPortal
        activeSubject={activeSubject}
        totalXp={totalXp}
        bestScore={krillionBestScore}
        initialPackId={initialPackId}
        packRequestId={packRequestId}
        exitLabel={exitLabel}
        onSelectSubject={onSelectSubject}
        onExitPortal={onExitPortal}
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
    </>
  );
}
