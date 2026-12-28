import { useMemo } from 'react';
import { AlertTriangle, ScanText, X } from 'lucide-react';
import type { PaperBankEntry } from '../../lib/paper-bank';
import { getVerifiedErTraps } from '../../lib/er-traps';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';
import { MODAL_CARD_CLASS, ModalShell } from '../ui/ModalShell';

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
  const traps = useMemo(() => getVerifiedErTraps(entry.id), [entry.id]);

  return (
    <ModalShell
      ariaLabel="ER Traps"
      isActive={isActive}
      onClose={onClose}
      cardClassName={`${MODAL_CARD_CLASS} flex flex-col`}
    >
      <div className="sticky top-0 z-10 bg-white dark:bg-zinc-900 px-5 sm:px-6 pt-5 sm:pt-6 pb-4 border-b border-black/10 dark:border-white/10 flex items-start justify-between gap-4 shrink-0">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>{entry.paperCode} · {entry.componentLabel}</span>
          </div>
          <h2 className="font-display text-[21px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
            ER Traps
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

      <div className="px-5 sm:px-6 py-5 space-y-4">
        {traps && traps.length > 0 ? (
          <>
            <p className="text-[13px] leading-relaxed text-[#48484A] dark:text-[#C7C7CC]">
              Official Cambridge Examiner Report warnings and common candidate pitfalls for{' '}
              <span className="font-semibold text-[#1D1D1F] dark:text-white">{entry.paperCode}</span>.
            </p>

            <div className="space-y-4">
              {traps.map((item) => (
                <div
                  key={`${item.q}-${item.page}`}
                  className="rounded-[18px] bg-amber-500/[0.07] dark:bg-amber-500/[0.09] border border-amber-500/22 dark:border-amber-400/25 p-4 sm:p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11.5px] font-bold text-[#1D1D1F] dark:text-white bg-black/[0.06] dark:bg-white/[0.12] px-2.5 py-0.5 rounded-full shrink-0">
                        {item.q}
                      </span>
                      <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] truncate">
                        PDF Page {item.page}
                      </span>
                    </div>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[#3A3A3C] dark:text-[#E5E5EA]">
                    <FormattedSciText text={item.text} />
                  </p>

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onPracticeInDecoder({
                          subject: entry.subject,
                          paperCode: entry.paperCode,
                          topicId: `${entry.subject}-${item.q}`,
                          marksAvailable: 3,
                          questionText: `${entry.paperCode} ${item.q}: "${item.text}"`,
                          markSchemeText: `Examiner report warning from PDF page ${item.page}: ${item.text}`,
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
          </>
        ) : (
          <div className="rounded-[18px] bg-black/[0.03] dark:bg-white/[0.04] border border-dashed border-black/[0.1] dark:border-white/[0.12] p-8 text-center space-y-2 my-4">
            <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-white">
              Traps not yet added
            </p>
            <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D]">
              Official examiner traps for this paper will be indexed in an upcoming update.
            </p>
          </div>
        )}
      </div>
    </ModalShell>
  );
}
