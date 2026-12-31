import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlertTriangle,
  Loader2,
  Minus,
  Plus,
  ScanText,
} from 'lucide-react';
import {
  PDF_ZOOM_MAX,
  PDF_ZOOM_MIN,
  computeCanvasRenderDimensions,
  computeVisiblePage,
  formatZoomPercent,
  stepZoomScale,
  type PageMetric,
} from '../../utils/pdfViewerMath';
import {
  extractQuestionsFromPdfPages,
  reconstructPageLines,
  type ExtractedPdfQuestion,
  type PdfPageLines,
} from '../../utils/pdfQuestionExtractor';

// Bundle the matching PDF.js worker through Vite so Safari, iPadOS, Chrome,
// mobile, and offline Cloud Run deployments all resolve it with zero CORS/CDN errors.
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

export interface CapturedPdfPage {
  dataUrl: string;
  pageNumber: number;
  totalPages: number;
}

interface PdfCanvasViewerProps {
  file: File;
  paneLabel: 'QP' | 'MS';
  targetPageRequest?: { page: number; nonce: number } | null;
  onSendPageToDecoder?: (capture: CapturedPdfPage) => void;
  onQuestionsExtracted?: (
    questions: ExtractedPdfQuestion[],
    status: 'loading' | 'done' | 'error'
  ) => void;
}

interface PageMeta {
  pageNumber: number;
  baseWidth: number;
  baseHeight: number;
}

export function PdfCanvasViewer({
  file,
  paneLabel,
  targetPageRequest,
  onSendPageToDecoder,
  onQuestionsExtracted,
}: PdfCanvasViewerProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pageWrapperRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);
  const loadingTaskRef = useRef<pdfjsLib.PDFDocumentLoadingTask | null>(null);
  const renderGenerationRef = useRef(0);
  const activeTasksRef = useRef<pdfjsLib.RenderTask[]>([]);
  const onQuestionsExtractedRef = useRef(onQuestionsExtracted);
  onQuestionsExtractedRef.current = onQuestionsExtracted;

  const [pagesMeta, setPagesMeta] = useState<PageMeta[]>([]);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomScale, setZoomScale] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [capturing, setCapturing] = useState(false);

  // Measure pane width so 100% zoom fits an A4 page cleanly side-by-side
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.max(0, Math.floor(el.clientWidth));
      setContainerWidth((prev) => (Math.abs(prev - next) >= 4 ? next : prev));
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load PDF bytes directly from the local File via ArrayBuffer
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setPagesMeta([]);
    setNumPages(0);
    setCurrentPage(1);
    setZoomScale(1);

    // Cancel any previous renders & destroy previous document
    for (const task of activeTasksRef.current) {
      try {
        task.cancel();
      } catch {
        // Task may already be settled
      }
    }
    activeTasksRef.current = [];

    if (loadingTaskRef.current) {
      loadingTaskRef.current.destroy().catch(() => {});
      loadingTaskRef.current = null;
    }
    pdfDocRef.current = null;

    const loadDocument = async () => {
      try {
        const buffer = await file.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
        });
        loadingTaskRef.current = loadingTask;
        const doc = await loadingTask.promise;
        if (cancelled) {
          loadingTask.destroy().catch(() => {});
          return;
        }

        pdfDocRef.current = doc;
        const metas: PageMeta[] = [];
        for (let i = 1; i <= doc.numPages; i += 1) {
          const page = await doc.getPage(i);
          if (cancelled) return;
          const viewport = page.getViewport({ scale: 1 });
          metas.push({
            pageNumber: i,
            baseWidth: viewport.width,
            baseHeight: viewport.height,
          });
        }

        if (cancelled) return;
        setNumPages(doc.numPages);
        setPagesMeta(metas);
        setLoading(false);

        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }

        // Extract real questions from the PDF text layer without blocking canvas rendering
        if (onQuestionsExtractedRef.current) {
          onQuestionsExtractedRef.current([], 'loading');
          void (async () => {
            try {
              const pageLines: PdfPageLines[] = [];
              for (let i = 1; i <= doc.numPages; i += 1) {
                if (cancelled) return;
                const page = await doc.getPage(i);
                const textContent = await page.getTextContent();
                if (cancelled) return;
                pageLines.push({
                  pageNumber: i,
                  lines: reconstructPageLines(textContent.items as Array<{ str?: string; transform?: number[]; hasEOL?: boolean }>),
                });
              }
              if (cancelled) return;
              const extracted = extractQuestionsFromPdfPages(pageLines);
              onQuestionsExtractedRef.current?.(extracted, 'done');
            } catch {
              if (!cancelled) {
                onQuestionsExtractedRef.current?.([], 'error');
              }
            }
          })();
        }
      } catch (err) {
        if (cancelled) return;
        const msg =
          err instanceof Error && err.message.toLowerCase().includes('password')
            ? 'This PDF is password-protected and cannot be rendered inline.'
            : 'Could not render this PDF locally. Try another file or open it in a new tab.';
        setErrorMsg(msg);
        setLoading(false);
      }
    };

    void loadDocument();

    return () => {
      cancelled = true;
      renderGenerationRef.current += 1;
      for (const task of activeTasksRef.current) {
        try {
          task.cancel();
        } catch {
          // Ignore cancellation errors on unmount
        }
      }
      activeTasksRef.current = [];
      if (loadingTaskRef.current) {
        loadingTaskRef.current.destroy().catch(() => {});
        loadingTaskRef.current = null;
      }
      pdfDocRef.current = null;
    };
  }, [file]);

  // Compute the base fit-to-width factor so 100% feels native inside split-screen panes
  const computePageCssScale = useCallback(
    (baseWidth: number) => {
      const usableWidth = containerWidth > 0 ? Math.max(240, containerWidth - 32) : baseWidth;
      const fitRatio = Math.min(1.35, Math.max(0.45, usableWidth / Math.max(1, baseWidth)));
      return fitRatio * zoomScale;
    },
    [containerWidth, zoomScale]
  );

  // Render every page (1..numPages) vertically onto its dedicated high-DPI canvas
  useEffect(() => {
    const doc = pdfDocRef.current;
    if (!doc || pagesMeta.length === 0 || loading) return;

    const generation = renderGenerationRef.current + 1;
    renderGenerationRef.current = generation;

    // Cancel stale render tasks before starting a new pass
    for (const task of activeTasksRef.current) {
      try {
        task.cancel();
      } catch {
        // Ignore
      }
    }
    activeTasksRef.current = [];

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    setRendering(true);

    const renderAllPages = async () => {
      try {
        for (const meta of pagesMeta) {
          if (renderGenerationRef.current !== generation) return;
          const canvas = canvasRefs.current.get(meta.pageNumber);
          if (!canvas) continue;

          const page = await doc.getPage(meta.pageNumber);
          if (renderGenerationRef.current !== generation) return;

          const targetScale = computePageCssScale(meta.baseWidth);
          const dims = computeCanvasRenderDimensions(
            meta.baseWidth,
            meta.baseHeight,
            targetScale,
            dpr
          );

          // Set exact CSS layout dimensions and high-DPI backing-store resolution
          canvas.width = dims.pixelWidth;
          canvas.height = dims.pixelHeight;
          canvas.style.width = `${dims.cssWidth}px`;
          canvas.style.height = `${dims.cssHeight}px`;

          const ctx = canvas.getContext('2d', { alpha: false });
          if (!ctx) continue;

          // Fill crisp white paper backdrop before drawing PDF operators
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, dims.pixelWidth, dims.pixelHeight);

          const viewport = page.getViewport({ scale: dims.renderScale });
          const renderTask = page.render({
            canvas,
            canvasContext: ctx,
            viewport,
          });
          activeTasksRef.current.push(renderTask);

          try {
            await renderTask.promise;
          } catch (renderErr) {
            if (
              renderErr instanceof Error &&
              renderErr.name === 'RenderingCancelledException'
            ) {
              return;
            }
            throw renderErr;
          }
        }
      } catch {
        if (renderGenerationRef.current === generation) {
          setErrorMsg('A page failed to render. Try adjusting zoom or reloading the PDF.');
        }
      } finally {
        if (renderGenerationRef.current === generation) {
          setRendering(false);
        }
      }
    };

    void renderAllPages();
  }, [pagesMeta, loading, computePageCssScale]);

  // Keep page indicator synchronized with whichever page dominates the viewport
  const updateVisiblePage = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || pagesMeta.length === 0) return;

    const metrics: PageMetric[] = [];
    for (const meta of pagesMeta) {
      const wrapper = pageWrapperRefs.current.get(meta.pageNumber);
      if (!wrapper) continue;
      metrics.push({
        pageNumber: meta.pageNumber,
        offsetTop: wrapper.offsetTop,
        height: wrapper.offsetHeight,
      });
    }

    const nextPage = computeVisiblePage(
      metrics,
      container.scrollTop,
      container.clientHeight
    );
    setCurrentPage(nextPage);
  }, [pagesMeta]);

  useEffect(() => {
    updateVisiblePage();
  }, [pagesMeta, zoomScale, containerWidth, updateVisiblePage]);

  // Smoothly jump to a requested page (e.g. when clicking an extracted question in AI Decoder)
  useEffect(() => {
    if (!targetPageRequest || pagesMeta.length === 0) return;
    const container = scrollContainerRef.current;
    const wrapper = pageWrapperRefs.current.get(targetPageRequest.page);
    if (!container || !wrapper) return;
    const targetTop = Math.max(0, wrapper.offsetTop - 52);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
    setCurrentPage(targetPageRequest.page);
  }, [targetPageRequest, pagesMeta]);

  const handleCaptureVisiblePage = () => {
    if (!onSendPageToDecoder) return;
    const canvas = canvasRefs.current.get(currentPage);
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    setCapturing(true);
    try {
      const dataUrl = canvas.toDataURL('image/png');
      onSendPageToDecoder({
        dataUrl,
        pageNumber: currentPage,
        totalPages: numPages,
      });
    } catch {
      setErrorMsg('Could not capture the visible page image.');
    } finally {
      window.setTimeout(() => setCapturing(false), 180);
    }
  };

  return (
    <div
      className="relative flex flex-col w-full h-full min-h-0 bg-[#E5E5EA] dark:bg-[#0B0B0D]"
      data-testid={`pdf-viewer-${paneLabel.toLowerCase()}`}
      data-page={currentPage}
      data-num-pages={numPages}
      data-zoom={Math.round(zoomScale * 100)}
    >
      {/* Floating Apple Liquid Glass Controls Bar */}
      <div className="pointer-events-none absolute top-2.5 inset-x-0 z-20 flex justify-center px-3">
        <div className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl sm:rounded-full border border-white/70 dark:border-white/[0.14] bg-white/85 dark:bg-zinc-900/86 backdrop-blur-md px-2 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-6px_rgba(0,0,0,0.18)]">
          {/* Zoom Controls */}
          <div className="inline-flex items-center gap-0.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] p-0.5">
            <button
              type="button"
              onClick={() => setZoomScale((s) => stepZoomScale(s, 'out'))}
              disabled={zoomScale <= PDF_ZOOM_MIN || loading}
              aria-label={`Zoom out ${paneLabel} PDF`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white dark:hover:bg-white/[0.16] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(1)}
              disabled={loading}
              aria-label={`Reset ${paneLabel} PDF zoom to 100%`}
              className="min-w-[44px] h-6 px-1.5 rounded-full text-[11px] font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
            >
              {formatZoomPercent(zoomScale)}
            </button>
            <button
              type="button"
              onClick={() => setZoomScale((s) => stepZoomScale(s, 'in'))}
              disabled={zoomScale >= PDF_ZOOM_MAX || loading}
              aria-label={`Zoom in ${paneLabel} PDF`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white dark:hover:bg-white/[0.16] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <span className="h-4 w-px bg-black/[0.1] dark:bg-white/[0.14]" aria-hidden="true" />

          {/* Live Page Indicator */}
          <span
            aria-live="polite"
            className="px-1.5 text-[11.5px] font-medium tabular-nums text-[#1D1D1F] dark:text-[#E5E5EA] whitespace-nowrap inline-flex items-center gap-1.5"
          >
            {rendering && !loading && (
              <Loader2 className="h-3 w-3 animate-spin text-[#0071E3] dark:text-[#0A84FF]" />
            )}
            <span>
              {numPages > 0 ? `Page ${currentPage} of ${numPages}` : 'Loading...'}
            </span>
          </span>

          {onSendPageToDecoder && (
            <>
              <span className="h-4 w-px bg-black/[0.1] dark:bg-white/[0.14]" aria-hidden="true" />

              <button
                type="button"
                onClick={handleCaptureVisiblePage}
                disabled={loading || numPages === 0 || capturing}
                className="inline-flex h-6.5 items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-2.5 text-[11px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-45 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
              >
                <ScanText className="h-3 w-3 shrink-0" />
                <span>Send Visible Page to Mark-Scheme Decoder</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Scrollable Multi-Page Canvas Stack */}
      <div
        ref={scrollContainerRef}
        onScroll={updateVisiblePage}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-auto pt-14 pb-6 px-3 sm:px-4"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {loading && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#0071E3] dark:text-[#0A84FF]" />
            <div className="text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
              Rendering {file.name} at high DPI...
            </div>
            <p className="text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
              100% local · all pages ready for smooth scrolling
            </p>
          </div>
        )}

        {errorMsg && !loading && (
          <div className="h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#FF3B30]/12 dark:bg-[#FF453A]/20 flex items-center justify-center text-[#FF3B30] dark:text-[#FF453A]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <p className="max-w-sm text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
              {errorMsg}
            </p>
          </div>
        )}

        {!loading && !errorMsg && pagesMeta.length > 0 && (
          <div className="flex flex-col items-center gap-4 w-max min-w-full">
            {pagesMeta.map((meta) => {
              const targetScale = computePageCssScale(meta.baseWidth);
              const approxW = Math.round(meta.baseWidth * targetScale);
              const approxH = Math.round(meta.baseHeight * targetScale);
              return (
                <div
                  key={`${file.name}-p-${meta.pageNumber}`}
                  ref={(el) => {
                    if (el) pageWrapperRefs.current.set(meta.pageNumber, el);
                    else pageWrapperRefs.current.delete(meta.pageNumber);
                  }}
                  className="relative bg-white rounded-[8px] shadow-[0_6px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] overflow-hidden shrink-0"
                  style={{ width: approxW, height: approxH }}
                >
                  <canvas
                    ref={(el) => {
                      if (el) canvasRefs.current.set(meta.pageNumber, el);
                      else canvasRefs.current.delete(meta.pageNumber);
                    }}
                    data-testid={`pdf-canvas-${paneLabel.toLowerCase()}-${meta.pageNumber}`}
                    aria-label={`${paneLabel} PDF page ${meta.pageNumber} of ${numPages}`}
                    className="block"
                  />
                  <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-mono font-medium text-white backdrop-blur-sm tabular-nums">
                    {meta.pageNumber} / {numPages}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
