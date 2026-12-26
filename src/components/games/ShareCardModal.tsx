import { useState } from 'react';
import { Copy, Check, X } from 'lucide-react';
import { buildDiscordShareText } from '../../utils/caieLogic';

interface ShareCardModalProps {
  mode: string;
  scoreLabel: string;
  grid: string;
  xpEarned: number;
  streakDays: number;
  customText?: string;
  onClose: () => void;
}

export function ShareCardModal({
  mode,
  scoreLabel,
  grid,
  xpEarned,
  streakDays,
  customText,
  onClose,
}: ShareCardModalProps) {
  const [copied, setCopied] = useState(false);

  const dateLabel = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });

  const shareText =
    customText ??
    buildDiscordShareText({
      mode,
      dateLabel,
      scoreLabel,
      grid,
      xpEarned,
      streakDays,
    });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 dark:bg-black/70 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share Cambrillion result"
    >
      <div className="apple-card w-full max-w-md rounded-[24px] p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[19px] font-bold text-[#1D1D1F] dark:text-white">
            Share your result
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <pre className="apple-subsurface rounded-[16px] p-4 font-mono text-[12px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-pre-wrap">
          {shareText}
        </pre>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16]"
          >
            Done
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Share Card'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
