export const PDF_ZOOM_MIN = 0.5;
export const PDF_ZOOM_MAX = 2.5;
export const PDF_ZOOM_STEP = 0.25;
// Safe pixel-area ceiling so iPadOS / iOS Safari never hits its ~16.7M canvas memory limit
export const MAX_CANVAS_PIXELS = 12_000_000;

export interface PageMetric {
  pageNumber: number;
  offsetTop: number;
  height: number;
}

export interface CanvasRenderDimensions {
  cssWidth: number;
  cssHeight: number;
  pixelWidth: number;
  pixelHeight: number;
  renderScale: number;
}

/**
 * Clamp a zoom scale within supported bounds and avoid floating-point drift.
 */
export function clampZoomScale(scale: number): number {
  if (!Number.isFinite(scale)) return 1;
  const clamped = Math.min(PDF_ZOOM_MAX, Math.max(PDF_ZOOM_MIN, scale));
  return Math.round(clamped * 100) / 100;
}

/**
 * Step zoom scale up or down by one preset increment.
 */
export function stepZoomScale(scale: number, direction: 'in' | 'out'): number {
  const delta = direction === 'in' ? PDF_ZOOM_STEP : -PDF_ZOOM_STEP;
  return clampZoomScale(scale + delta);
}

/**
 * Format a numeric zoom scale (e.g. 1.25) as a whole-number percentage ("125%").
 */
export function formatZoomPercent(scale: number): string {
  return `${Math.round(clampZoomScale(scale) * 100)}%`;
}

/**
 * Determine which 1-indexed page occupies the greatest vertical portion of the
 * visible scroll viewport. Falls back to page 1 when metrics are empty.
 */
export function computeVisiblePage(
  metrics: readonly PageMetric[],
  scrollTop: number,
  containerHeight: number
): number {
  if (metrics.length === 0) return 1;
  if (containerHeight <= 0) return metrics[0].pageNumber;

  const viewTop = Math.max(0, scrollTop);
  const viewBottom = viewTop + containerHeight;

  let bestPage = metrics[0].pageNumber;
  let bestOverlap = -1;

  for (const m of metrics) {
    const pageTop = m.offsetTop;
    const pageBottom = m.offsetTop + m.height;
    const overlap = Math.min(viewBottom, pageBottom) - Math.max(viewTop, pageTop);
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      bestPage = m.pageNumber;
    }
  }

  return bestPage;
}

/**
 * Compute CSS layout dimensions and backing-store canvas pixel dimensions at
 * high-DPI sharpness, while capping backing-store area for mobile/iPadOS safety.
 */
export function computeCanvasRenderDimensions(
  baseWidth: number,
  baseHeight: number,
  scale: number,
  devicePixelRatio: number
): CanvasRenderDimensions {
  const safeBaseW = Math.max(1, baseWidth);
  const safeBaseH = Math.max(1, baseHeight);
  const safeScale = clampZoomScale(scale);
  const safeDpr = Math.min(2.5, Math.max(1, Number.isFinite(devicePixelRatio) ? devicePixelRatio : 1));

  const cssWidth = Math.round(safeBaseW * safeScale);
  const cssHeight = Math.round(safeBaseH * safeScale);

  let effectiveScale = safeScale * safeDpr;
  const rawPixels = safeBaseW * effectiveScale * (safeBaseH * effectiveScale);
  if (rawPixels > MAX_CANVAS_PIXELS) {
    const ratio = Math.sqrt(MAX_CANVAS_PIXELS / rawPixels);
    effectiveScale *= ratio;
  }

  return {
    cssWidth,
    cssHeight,
    pixelWidth: Math.max(1, Math.floor(safeBaseW * effectiveScale)),
    pixelHeight: Math.max(1, Math.floor(safeBaseH * effectiveScale)),
    renderScale: effectiveScale,
  };
}
