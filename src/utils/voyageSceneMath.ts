import { MAX_SCORE, ODYSSEY_WAYPOINTS } from './cambrillionLogic';

/** Virtual horizontal ocean coordinate space (in CSS px at scale = 1). */
export const VOYAGE_WORLD_WIDTH = 2800;
export const VOYAGE_START_X = 280;
export const VOYAGE_END_X = 2520;
export const VOYAGE_WORLD_SPAN = VOYAGE_END_X - VOYAGE_START_X;

export type LandmarkKind =
  | 'home_port'
  | 'strait'
  | 'reef_lighthouse'
  | 'uncharted_spire'
  | 'observatory'
  | 'prime_meridian';

export interface VoyageLandmark {
  points: number;
  name: string;
  shortName: string;
  worldX: number;
  kind: LandmarkKind;
}

const LANDMARK_KINDS: readonly LandmarkKind[] = [
  'home_port',
  'strait',
  'reef_lighthouse',
  'uncharted_spire',
  'observatory',
  'prime_meridian',
];

export const VOYAGE_LANDMARKS: readonly VoyageLandmark[] = ODYSSEY_WAYPOINTS.map(
  (wp, idx) => ({
    points: wp.points,
    name: wp.name,
    shortName: wp.shortName,
    worldX: scoreToWorldX(wp.points),
    kind: LANDMARK_KINDS[idx] ?? 'home_port',
  }),
);

export function clampVoyageScore(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(MAX_SCORE, score));
}

export function scoreToWorldX(score: number): number {
  const ratio = clampVoyageScore(score) / MAX_SCORE;
  return VOYAGE_START_X + ratio * VOYAGE_WORLD_SPAN;
}

/**
 * Computes the horizontal camera translateX (in px) so the ship stays framed
 * nicely left-of-center while never exposing empty space past either edge of
 * the ocean world.
 */
export function getCameraTranslateX(
  shipWorldX: number,
  viewportWidth: number,
  worldScale = 1,
): number {
  const vw = Math.max(320, viewportWidth);
  const scale = Math.max(0.4, worldScale);
  const scaledWorldWidth = VOYAGE_WORLD_WIDTH * scale;

  if (scaledWorldWidth <= vw) {
    return (vw - scaledWorldWidth) / 2;
  }

  // Keep the ship anchored slightly left-of-center on desktop so upcoming
  // landmarks are always visible ahead on the horizon.
  const anchorRatio = vw < 640 ? 0.44 : 0.38;
  const desired = vw * anchorRatio - shipWorldX * scale;
  const minTranslate = vw - scaledWorldWidth;
  return Math.max(minTranslate, Math.min(0, desired));
}

export function getWorldScaleForViewport(viewportWidth: number): number {
  if (viewportWidth < 480) return 0.72;
  if (viewportWidth < 768) return 0.84;
  if (viewportWidth < 1200) return 0.94;
  return 1;
}

export interface SkyLayerWeights {
  /** 0..1 opacity for base dawn layer (always 1 as bottom foundation). */
  dawn: number;
  /** 0..1 opacity overlay for crisp morning sky. */
  morning: number;
  /** 0..1 opacity overlay for amber dusk sunset. */
  dusk: number;
  /** 0..1 opacity overlay for starry midnight sky. */
  night: number;
  /** 0..1 opacity for sun disc & warm horizon glow. */
  sunOpacity: number;
  /** Normalized height (0 = horizon, 1 = zenith) for sun arc. */
  sunArcY: number;
  /** 0..1 horizontal position across sky for sun. */
  sunArcX: number;
  /** 0..1 opacity for crescent moon. */
  moonOpacity: number;
  /** 0..1 opacity for constellation stars. */
  starsOpacity: number;
  /** 0..1 opacity for aurora ribbons near The Prime Meridian. */
  auroraOpacity: number;
  /** 0..1 darkening tint for distant ridges and ocean depth. */
  nightShade: number;
  phaseLabel: 'Dawn' | 'Morning' | 'Dusk' | 'Starry Night';
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Maps voyage progress (0..1) into compositor-friendly opacity weights so the
 * sky transitions seamlessly from Dawn -> Morning -> Dusk -> Starry Night.
 */
export function getSkyLayerWeights(progress: number): SkyLayerWeights {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));

  const morning = smoothstep(0.08, 0.36, p);
  const dusk = smoothstep(0.38, 0.68, p);
  const night = smoothstep(0.68, 0.96, p);

  const sunOpacity = 1 - smoothstep(0.56, 0.78, p);
  const sunArcX = 0.16 + Math.min(1, p / 0.76) * 0.68;
  const sunArcY = Math.sin(Math.min(1, p / 0.76) * Math.PI);

  const moonOpacity = smoothstep(0.62, 0.88, p);
  const starsOpacity = smoothstep(0.5, 0.86, p);
  const auroraOpacity = smoothstep(0.72, 1.0, p);
  const nightShade = smoothstep(0.45, 0.95, p);

  const phaseLabel: SkyLayerWeights['phaseLabel'] =
    p < 0.26 ? 'Dawn' : p < 0.56 ? 'Morning' : p < 0.8 ? 'Dusk' : 'Starry Night';

  return {
    dawn: 1,
    morning,
    dusk,
    night,
    sunOpacity,
    sunArcY,
    sunArcX,
    moonOpacity,
    starsOpacity,
    auroraOpacity,
    nightShade,
    phaseLabel,
  };
}

/**
 * Returns the sailing phase duration (ms). Valid answers linger ~2 seconds
 * with slight scaling proportional to points earned; misses bob briefly in place.
 */
export function computeSailDurationMs(
  pointsEarned: number,
  valid: boolean,
  reducedMotion: boolean,
): number {
  if (reducedMotion) return valid && pointsEarned >= 100 ? 850 : 600;
  if (!valid || pointsEarned <= 0) return 1550;
  if (pointsEarned >= 100) return 2250;
  const bonus = Math.round((Math.min(100, pointsEarned) / 100) * 320);
  return 1850 + bonus;
}

/**
 * Returns the wake streak scale (0..1) proportional to points earned.
 */
export function getWakeIntensity(pointsEarned: number, valid: boolean): number {
  if (!valid || pointsEarned <= 0) return 0;
  return Math.max(0.28, Math.min(1, pointsEarned / 100));
}

export function getCrossedWaypoints(
  fromScore: number,
  toScore: number,
): VoyageLandmark[] {
  const from = clampVoyageScore(fromScore);
  const to = clampVoyageScore(toScore);
  if (to <= from) return [];
  return VOYAGE_LANDMARKS.filter((lm) => lm.points > from && lm.points <= to);
}
