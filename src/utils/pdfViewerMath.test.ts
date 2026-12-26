import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_CANVAS_PIXELS,
  clampZoomScale,
  computeCanvasRenderDimensions,
  computeVisiblePage,
  formatZoomPercent,
  stepZoomScale,
} from './pdfViewerMath';

test('clampZoomScale and stepZoomScale enforce bounds cleanly', () => {
  assert.equal(clampZoomScale(1), 1);
  assert.equal(clampZoomScale(0.1), 0.5);
  assert.equal(clampZoomScale(4.2), 2.5);
  assert.equal(clampZoomScale(Number.NaN), 1);
  assert.equal(stepZoomScale(1, 'in'), 1.25);
  assert.equal(stepZoomScale(1, 'out'), 0.75);
  assert.equal(stepZoomScale(2.5, 'in'), 2.5);
  assert.equal(stepZoomScale(0.5, 'out'), 0.5);
  assert.equal(formatZoomPercent(1.25), '125%');
  assert.equal(formatZoomPercent(0.75), '75%');
});

test('computeVisiblePage picks the page with largest viewport overlap', () => {
  const metrics = [
    { pageNumber: 1, offsetTop: 0, height: 800 },
    { pageNumber: 2, offsetTop: 816, height: 800 },
    { pageNumber: 3, offsetTop: 1632, height: 800 },
  ];
  assert.equal(computeVisiblePage([], 0, 600), 1);
  assert.equal(computeVisiblePage(metrics, 0, 600), 1);
  assert.equal(computeVisiblePage(metrics, 700, 600), 2);
  assert.equal(computeVisiblePage(metrics, 1550, 600), 3);
});

test('computeCanvasRenderDimensions preserves DPR sharpness and caps mobile area', () => {
  const standard = computeCanvasRenderDimensions(595, 842, 1, 2);
  assert.equal(standard.cssWidth, 595);
  assert.equal(standard.cssHeight, 842);
  assert.equal(standard.pixelWidth, 1190);
  assert.equal(standard.pixelHeight, 1684);

  const huge = computeCanvasRenderDimensions(2000, 2800, 2.5, 3);
  assert.ok(huge.pixelWidth * huge.pixelHeight <= MAX_CANVAS_PIXELS);
});
