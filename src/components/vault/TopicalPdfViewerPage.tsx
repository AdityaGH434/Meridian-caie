import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Download,
  FileText,
  Loader2,
  Moon,
  Sun,
} from 'lucide-react';
import {
  getTopicalPdfRecord,
  triggerPdfDownload,
  type StoredTopicalPdfRecord,
} from '../../utils/topicalPdfBuilder';
import { PdfCanvasViewer } from './PdfCanvasViewer';

interface TopicalPdfViewerPageProps {
  pdfId: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBackToTopicals: () => void;
}

type ViewerMode = 'canvas' | 'iframe';

export function TopicalPdfViewerPage({
  pdfId,
  theme,
  onToggleTheme,
  onBackToTopicals,
}: TopicalPdfViewerPageProps) {
  const [record, setRecord] = useState<StoredTopicalPdfRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [viewerMode, setViewerMode] = useState<ViewerMode>('canvas');
  const [freshBlobUrl, setFreshBlobUrl] = useState<string | null>(null);

  // Load persisted PDF bytes & metadata from IndexedDB
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    if (!pdfId) {
      setLoading(false);
      setErrorMsg('No PDF document ID was provided in the URL.');
      return;
    }

    getTopicalPdfRecord(pdfId)
      .then((loaded) => {
        if (cancelled) return;
        if (!loaded) {
          setErrorMsg(
            'This worksheet PDF was not found in local IndexedDB storage. Return to Topicals to compile it again.'
          );
          setLoading(false);
          return;
        }
        setRecord(loaded);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unable to load the stored PDF from IndexedDB.'
        );
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [pdfId]);

  // Keep document title synchronized cleanly in browser tabs
  useEffect(() => {
    if (!record) return;
    const prevTitle = document.title;
    document.title = `${record.title} — Meridian CAIE`;
    return () => {
      document.title = prevTitle;
    };
  }, [record]);

  // Construct a clean File object for PdfCanvasViewer
  const pdfFile = useMemo(() => {
    if (!record) return null;
    const copy = new Uint8Array(record.pdfBytes.byteLength);
    copy.set(record.pdfBytes);
    return new File([copy], record.fileName, { type: 'application/pdf' });
  }, [record]);

  // Mint a fresh local Blob URL on load and whenever the Safari/iPad tab wakes up
  // so switching tabs and returning never hits WebKitBlobResource error 1
  const mintFreshBlobUrl = useCallback(() => {
    if (!record) return;
    const copy = new Uint8Array(record.pdfBytes.byteLength);
    copy.set(record.pdfBytes);
    const blob = new Blob([copy], { type: 'application/pdf' });
    const nextUrl = URL.createObjectURL(blob);
    setFreshBlobUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextUrl;
    });
  }, [record]);

  useEffect(() => {
    if (!record) {
      setFreshBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      return;
    }

    mintFreshBlobUrl();

    const handleVisibilityOrShow = () => {
      if (document.visibilityState === 'visible') {
        mintFreshBlobUrl();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityOrShow);
    window.addEventListener('pageshow', handleVisibilityOrShow);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrShow);
      window.removeEventListener('pageshow', handleVisibilityOrShow);
      setFreshBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, [record, mintFreshBlobUrl]);

  const handleDownload = useCallback(() => {
    if (!record) return;
    triggerPdfDownload(record.pdfBytes, record.fileName);
  }, [record]);

  const metaParts: string[] = [];
  if (record?.pageCount) {
    metaParts.push(`${record.pageCount} ${record.pageCount === 1 ? 'page' : 'pages'}`);
  }
  if (record?.totalMarks) {
    metaParts.push(`${record.totalMarks} ${record.totalMarks === 1 ? 'mark' : 'marks'}`);
  }
  if (record?.estimatedMinutes) {
    metaParts.push(`~${record.estimatedMinutes} mins`);
  }

  return (
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-[#F5F5F7] dark:bg-[#050507] text-[#1D1D1F] dark:text-[#F5F5F7]">
      {/* Dedicated Top Viewer Bar */}
      <header className="shrink-0 h-14 px-3 sm:px-5 border-b border-black/[0.08] dark:border-white/[0.1] bg-white/85 dark:bg-[#141418]/88 backdrop-blur-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackToTopicals}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.09] dark:border-white/[0.14] bg-black/[0.03] dark:bg-white/[0.07] px-3 text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Topicals</span>
          </button>

          <div className="min-w-0 flex items-center gap-2">
            <span className="hidden md:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 text-[#0071E3] dark:text-[#64D2FF]">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[13px] sm:text-[14px] font-semibold tracking-tight truncate">
                {record ? record.title : 'Meridian Topical PDF Viewer'}
              </h1>
              {record && (
                <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D] font-mono truncate tabular-nums">
                  {metaParts.length > 0 ? metaParts.join(' · ') : record.fileName}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {record && (
            <>
              {/* Reader Mode Switch (Canvas is iPad-safe; Native Frame uses auto-refreshed Blob) */}
              <div
                role="group"
                aria-label="PDF viewer mode"
                className="hidden sm:inline-flex items-center rounded-full bg-black/[0.05] dark:bg-white/[0.08] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={viewerMode === 'canvas'}
                  onClick={() => setViewerMode('canvas')}
                  className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    viewerMode === 'canvas'
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-sm'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  Reader
                </button>
                <button
                  type="button"
                  aria-pressed={viewerMode === 'iframe'}
                  onClick={() => {
                    mintFreshBlobUrl();
                    setViewerMode('iframe');
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    viewerMode === 'iframe'
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-white shadow-sm'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  Native Frame
                </button>
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] px-3.5 text-[12px] font-semibold text-white shadow-[0_2px_10px_rgba(0,113,227,0.28)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] bg-black/[0.03] dark:bg-white/[0.07] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 min-h-0 flex flex-col">
        {loading && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <Loader2 className="h-7 w-7 animate-spin text-[#0071E3] dark:text-[#0A84FF]" />
            <p className="text-[13.5px] font-medium">
              Loading saved worksheet PDF...
            </p>
          </div>
        )}

        {!loading && errorMsg && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <div className="h-12 w-12 rounded-2xl bg-[#FF3B30]/12 dark:bg-[#FF453A]/20 flex items-center justify-center text-[#FF3B30] dark:text-[#FF453A]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-1.5 max-w-md">
              <h2 className="font-display text-[18px] font-bold tracking-tight">
                Saved PDF Unavailable
              </h2>
              <p className="text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                {errorMsg}
              </p>
            </div>
            <button
              type="button"
              onClick={onBackToTopicals}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] px-4 text-[12.5px] font-semibold text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Topicals Builder</span>
            </button>
          </div>
        )}

        {!loading && !errorMsg && record && pdfFile && (
          <div className="flex-1 min-h-0 flex flex-col">
            {viewerMode === 'canvas' ? (
              <PdfCanvasViewer
                file={pdfFile}
                paneLabel={record.kind === 'markscheme' ? 'MS' : 'QP'}
              />
            ) : freshBlobUrl ? (
              <iframe
                key={freshBlobUrl}
                title={record.title}
                src={freshBlobUrl}
                className="flex-1 w-full bg-[#F5F5F7] dark:bg-[#0B0B0D] border-0"
              />
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
