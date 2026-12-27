import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_SCORE, ODYSSEY_WAYPOINTS } from './cambrillionLogic';
import {
  VOYAGE_END_X,
  VOYAGE_LANDMARKS,
  VOYAGE_START_X,
  VOYAGE_WORLD_WIDTH,
  computeSailDurationMs,
  getCameraTranslateX,
  getCrossedWaypoints,
  getSkyLayerWeights,
  getWakeIntensity,
  getWorldScaleForViewport,
  scoreToWorldX,
} from './voyageSceneMath';

test('VOYAGE_LANDMARKS preserves all six existing Odyssey waypoints in order', () => {
  assert.equal(VOYAGE_LANDMARKS.length, 6);
  assert.deepEqual(
    VOYAGE_LANDMARKS.map((l) => [l.points, l.name]),
    ODYSSEY_WAYPOINTS.map((w) => [w.points, w.name]),
  );
  assert.equal(scoreToWorldX(0), VOYAGE_START_X);
  assert.equal(scoreToWorldX(MAX_SCORE), VOYAGE_END_X);
  assert.ok(scoreToWorldX(-50) === VOYAGE_START_X);
  assert.ok(scoreToWorldX(999) === VOYAGE_END_X);
  for (let i = 1; i < VOYAGE_LANDMARKS.length; i += 1) {
    assert.ok(VOYAGE_LANDMARKS[i].worldX > VOYAGE_LANDMARKS[i - 1].worldX);
  }
});

test('getCameraTranslateX keeps ship framed and never exposes out-of-bounds void', () => {
  const vw = 1440;
  const scale = getWorldScaleForViewport(vw);
  const startCam = getCameraTranslateX(scoreToWorldX(0), vw, scale);
  const midCam = getCameraTranslateX(scoreToWorldX(350), vw, scale);
  const endCam = getCameraTranslateX(scoreToWorldX(700), vw, scale);

  assert.equal(startCam, 0);
  assert.ok(midCam < startCam && midCam > endCam);
  assert.ok(endCam >= vw - VOYAGE_WORLD_WIDTH * scale);

  // Mobile viewport clamps cleanly as well
  const mobileVw = 390;
  const mobileScale = getWorldScaleForViewport(mobileVw);
  const mobileEnd = getCameraTranslateX(scoreToWorldX(700), mobileVw, mobileScale);
  assert.ok(mobileEnd >= mobileVw - VOYAGE_WORLD_WIDTH * mobileScale);
  assert.ok(mobileEnd <= 0);
});

test('getSkyLayerWeights transitions smoothly from Dawn to Morning to Dusk to Starry Night', () => {
  const dawn = getSkyLayerWeights(0);
  assert.equal(dawn.phaseLabel, 'Dawn');
  assert.equal(dawn.morning, 0);
  assert.equal(dawn.night, 0);
  assert.equal(dawn.starsOpacity, 0);
  assert.ok(dawn.sunOpacity > 0.9);

  const morning = getSkyLayerWeights(0.4);
  assert.equal(morning.phaseLabel, 'Morning');
  assert.equal(morning.morning, 1);
  assert.ok(morning.dusk < 0.2);

  const dusk = getSkyLayerWeights(0.68);
  assert.equal(dusk.phaseLabel, 'Dusk');
  assert.equal(dusk.dusk, 1);
  assert.ok(dusk.starsOpacity > 0);

  const night = getSkyLayerWeights(1);
  assert.equal(night.phaseLabel, 'Starry Night');
  assert.equal(night.night, 1);
  assert.equal(night.sunOpacity, 0);
  assert.equal(night.moonOpacity, 1);
  assert.equal(night.starsOpacity, 1);
  assert.equal(night.auroraOpacity, 1);
});

test('computeSailDurationMs, getWakeIntensity, and getCrossedWaypoints behave accurately', () => {
  const missDur = computeSailDurationMs(0, false, false);
  const lowDur = computeSailDurationMs(20, true, false);
  const highDur = computeSailDurationMs(100, true, false);
  const reducedDur = computeSailDurationMs(80, true, true);

  assert.ok(lowDur >= 1800 && lowDur <= 2300);
  assert.ok(highDur > lowDur && highDur <= 2400);
  assert.ok(missDur < lowDur && missDur >= 1200);
  assert.ok(reducedDur < 900);

  assert.equal(getWakeIntensity(0, false), 0);
  assert.ok(getWakeIntensity(100, true) === 1);
  assert.ok(getWakeIntensity(10, true) < getWakeIntensity(90, true));

  const crossed = getCrossedWaypoints(120, 300);
  assert.deepEqual(
    crossed.map((w) => w.name),
    ['Strait of Fundamentals', 'Mark-Scheme Reef'],
  );
  assert.deepEqual(getCrossedWaypoints(200, 200), []);
});
