import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { FileUp } from 'lucide-react';
import { FULL_PAPER_BANK, PAPER_BANK_BY_SUBJECT } from '../../lib/paper-bank';
import { SUBJECTS } from '../../data/subjects';
import type {
  PaperQuestion,
  PastPaper,
  RecentLocalPdf,
  SubjectCode,
} from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { LocalPdfWorkspace } from './LocalPdfWorkspace';
import { PaperBankView } from './PaperBankView';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';

export type VaultSection = 'paperbank' | 'local_pdf';

export interface VaultJumpRequest {
  section?: VaultSection;
  openLocalPdfModal?: boolean;
  reqId: number;
}

interface ResourceVaultProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  onSelectSubject: (code: SubjectCode) => void;
  bookmarkedPaperIds: string[];
  recentLocalPdfs: RecentLocalPdf[];
  localPdfScratchpads: Record<string, string>;
  jumpRequest?: VaultJumpRequest | null;
  initialLocalPdfFiles?: File[] | null;
  onClearInitialLocalPdfFiles?: () => void;
  onToggleBookmark: (paperId: string) => void;
  onSendToDecoder: (question: PaperQuestion, paper: PastPaper) => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onLogRecentPdf: (entry: RecentLocalPdf) => void;
  onClearRecentPdfs: () => void;
  onSaveLocalPdfScratchpad: (paperKey: string, text: string) => void;
  onRecordWeakTopic: (
    topicId: string,
    subject: SubjectCode,
    marksEarned: number,
    marksAvailable: number
  ) => void;
  onPaperCompleted?: (paperId: string) => void;
}

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SUBJECT_ITEMS: ReadonlyArray<SegmentedPillItem<SubjectCode>> = SUBJECT_ORDER.map(
  (code) => ({
    id: code,
    label: (
      <>
        <span className="font-mono text-[11px] sm:text-[11.5px] opacity-80">
          {code}
        </span>
        <span>{SUBJECTS[code].name}</span>
      </>
    ),
  })
);

const VAULT_TAB_ITEMS: ReadonlyArray<SegmentedPillItem<VaultSection>> = [
  { id: 'paperbank', label: 'Paper Bank (2016–2026)' },
  { id: 'local_pdf', label: 'Local PDF Workspace' },
];

export const ResourceVault = memo(function ResourceVault({
  activeSubject,
  isActive = true,
  onSelectSubject,
  recentLocalPdfs,
  localPdfScratchpads,
  jumpRequest,
  initialLocalPdfFiles,
  onClearInitialLocalPdfFiles,
  onOpenDecoderPrefill,
  onLogRecentPdf,
  onClearRecentPdfs,
  onSaveLocalPdfScratchpad,
  onRecordWeakTopic,
  onPaperCompleted,
}: ResourceVaultProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [vaultSection, setVaultSection] = useState<VaultSection>(
    initialLocalPdfFiles && initialLocalPdfFiles.length > 0
      ? 'local_pdf'
      : jumpRequest?.section ?? 'paperbank'
  );
  const [localPdfOpen, setLocalPdfOpen] = useState(
    Boolean(
      (initialLocalPdfFiles && initialLocalPdfFiles.length > 0) ||
        jumpRequest?.openLocalPdfModal
    )
  );

  const lastJumpReqIdRef = useRef<number>(jumpRequest?.reqId ?? 0);
  const handleOpenLocalPdf = useCallback(() => setLocalPdfOpen(true), []);

  // Apply explicit navigation jumps (Hero section link, Decoder -> Local PDF)
  useEffect(() => {
    if (!jumpRequest || jumpRequest.reqId === lastJumpReqIdRef.current) return;
    lastJumpReqIdRef.current = jumpRequest.reqId;
    if (jumpRequest.section) {
      setVaultSection(jumpRequest.section);
    }
    if (jumpRequest.openLocalPdfModal) {
      setLocalPdfOpen(true);
    }
  }, [jumpRequest]);

  // Open Local PDF modal immediately if files were handed off while Vault is already mounted
  useEffect(() => {
    if (initialLocalPdfFiles && initialLocalPdfFiles.length > 0) {
      setVaultSection('local_pdf');
      setLocalPdfOpen(true);
    }
  }, [initialLocalPdfFiles]);

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* 4-Subject Liquid Glass Floating-Lens Dock */}
      <div className="shrink-0">
        <LiquidGlassSegmentedControl
          role="group"
          ariaLabel="Select CAIE subject"
          ariaMode="pressed"
          wrapRows
          items={SUBJECT_ITEMS}
          value={activeSubject}
          onChange={onSelectSubject}
          trackClassName="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-2xl sm:rounded-full max-w-full"
          buttonClassName="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] sm:text-[12.5px]"
        />
      </div>

      {/* Compact Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {subjectMeta.code} {subjectMeta.name}
          </h1>
          <span className="text-[13px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
            {vaultSection === 'paperbank'
              ? `${PAPER_BANK_BY_SUBJECT[activeSubject].length} papers · ${FULL_PAPER_BANK.length.toLocaleString()} indexed`
              : `${recentLocalPdfs.length} recent ${recentLocalPdfs.length === 1 ? 'PDF' : 'PDFs'}`}
          </span>
        </div>

        <LiquidGlassSegmentedControl
          role="tablist"
          ariaLabel="Vault sections"
          ariaMode="tab"
          items={VAULT_TAB_ITEMS}
          value={vaultSection}
          onChange={setVaultSection}
          trackClassName="inline-flex items-center p-1 rounded-full overflow-x-auto no-scrollbar max-w-full self-start md:self-auto shrink-0"
          buttonClassName="px-3.5 py-1.5 text-[12px] whitespace-nowrap"
        />
      </div>

      {vaultSection === 'paperbank' ? (
        <PaperBankView
          activeSubject={activeSubject}
          isActive={isActive}
          onOpenLocalPdf={handleOpenLocalPdf}
          onOpenDecoderPrefill={onOpenDecoderPrefill}
          onPaperCompleted={onPaperCompleted}
        />
      ) : (
        <div className="apple-card flex-1 min-h-0 rounded-[20px] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-5 overflow-y-auto">
          <div className="h-14 w-14 rounded-[18px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 border border-[#0071E3]/20 dark:border-[#64D2FF]/25 flex items-center justify-center">
            <FileUp className="h-7 w-7 text-[#0071E3] dark:text-[#64D2FF]" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <h2 className="font-display text-[22px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
              Local Split-Screen PDF Workspace
            </h2>
            <p className="text-[13.5px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
              Drop any Cambridge Question Paper and Mark Scheme PDF from your computer for side-by-side viewing, scratchpad notes, and instant grading — 100% local in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLocalPdfOpen(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] px-6 text-[13.5px] font-semibold text-white shadow-[0_4px_16px_rgba(0,113,227,0.3)] transition-colors cursor-pointer"
          >
            <FileUp className="h-4 w-4" />
            <span>Open Local PDF Workspace</span>
          </button>

          {recentLocalPdfs.length > 0 && (
            <div className="w-full max-w-xl pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-left">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                Recent Local PDFs
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recentLocalPdfs.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLocalPdfOpen(true)}
                    className="rounded-[14px] bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="font-mono text-[12px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                      {item.paperCode ?? item.fileName}
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D] truncate">
                      {item.fileName}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {localPdfOpen && (
        <LocalPdfWorkspace
          activeSubject={activeSubject}
          isActive={isActive}
          recentLocalPdfs={recentLocalPdfs}
          scratchpads={localPdfScratchpads}
          initialFiles={initialLocalPdfFiles}
          onClearInitialFiles={onClearInitialLocalPdfFiles}
          onClose={() => {
            onClearInitialLocalPdfFiles?.();
            setLocalPdfOpen(false);
          }}
          onLogRecentPdf={onLogRecentPdf}
          onClearRecentPdfs={onClearRecentPdfs}
          onSaveScratchpad={onSaveLocalPdfScratchpad}
          onLogWeakTopicMistake={onRecordWeakTopic}
          onOpenInFullDecoder={(prefill) => {
            setLocalPdfOpen(false);
            onOpenDecoderPrefill(prefill);
          }}
        />
      )}
    </div>
  );
});
