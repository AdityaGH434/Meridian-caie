import { useEffect, useMemo } from 'react';
import { AlertTriangle, ScanText, X } from 'lucide-react';
import { getErTrapsForPaper, type PaperBankEntry } from '../../lib/paper-bank';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';

interface ErTrapsModalProps {
  entry: PaperBankEntry;
  isActive?: boolean;
  onClose: () => void;
  onPracticeInDecoder: (prefill: DecoderPrefill) => void;
}

export function ErTrapsModal({
  entry,
  isActive = true,
  onClose,
  onPracticeInDecoder,
}: ErTrapsModalProps) {
  const { summary, traps } = useMemo(() => getErTrapsForPaper(entry), [entry]);

  useEffect(() => {
    if (!isActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isActive, onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 dark:bg-black/70 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Examiner Report traps for ${entry.paperCode}`}
      onClick={onClose}
    >
      <div
        className="apple-card w-full max-w-xl max-h-[85vh] rounded-[24px] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.08] flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>Examiner Report Traps · {entry.componentLabel}</span>
            </div>
            <h2 className="font-display text-[21px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
              {entry.paperCode}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close examiner traps"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <p className="text-[13px] leading-relaxed text-[#48484A] dark:text-[#C7C7CC]">
            <FormattedSciText text={summary} />
          </p>

          <div className="space-y-4">
            {traps.map((item) => (
              <div
                key={item.topicCode}
                className="rounded-[18px] bg-amber-500/[0.07] dark:bg-amber-500/[0.09] border border-amber-500/22 dark:border-amber-400/25 p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-bold text-[#1D1D1F] dark:text-white bg-black/[0.06] dark:bg-white/[0.12] px-2.5 py-0.5 rounded-full shrink-0">
                      {item.topicCode}
                    </span>
                    <span className="text-[13.5px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                      <FormattedSciText text={item.topicTitle} />
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#6E6E73] dark:text-[#98989D] shrink-0">
                    {item.level}
                  </span>
                </div>

                <p className="text-[13px] leading-relaxed text-[#3A3A3C] dark:text-[#E5E5EA]">
                  <FormattedSciText text={item.trap} />
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.requiredKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-white/80 dark:bg-white/[0.09] border border-black/[0.06] dark:border-white/[0.1] px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap"
                      >
                        <FormattedSciText text={kw} />
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPracticeInDecoder({
                        subject: entry.subject,
                        paperCode: entry.paperCode,
                        topicId: `${entry.subject}-${item.topicCode}`,
                        marksAvailable: 3,
                        questionText: `Address the ${entry.paperCode} examiner warning for ${item.topicTitle}: "${item.trap}"`,
                        markSchemeText: `Required keywords: ${item.requiredKeywords.join(', ')}.`,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <ScanText className="h-3.5 w-3.5" />
                    <span>Open in Decoder</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
