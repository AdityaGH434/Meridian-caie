import { memo, useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
} from 'framer-motion';
import { MAX_SCORE, getVoyageWaypoint } from '../../utils/cambrillionLogic';
import {
  VOYAGE_END_X,
  VOYAGE_LANDMARKS,
  VOYAGE_START_X,
  VOYAGE_WORLD_SPAN,
  VOYAGE_WORLD_WIDTH,
  clampVoyageScore,
  computeSailDurationMs,
  getCameraTranslateX,
  getCrossedWaypoints,
  getSkyLayerWeights,
  getWakeIntensity,
  getWorldScaleForViewport,
  scoreToWorldX,
  type VoyageLandmark,
} from '../../utils/voyageSceneMath';

export interface MeridianVoyageSceneProps {
  /** Destination voyage score (0..700). */
  score: number;
  /** Score at the start of the active sailing leg. */
  sailFromScore: number;
  /** Points earned on the latest answer (0 on miss/timeout). */
  lastEarned: number;
  /** Whether the latest answer was valid. */
  lastValid: boolean;
  /** True while the question card is hidden during the ~2s sailing cutscene. */
  isSailing: boolean;
  /** Increments every time a round finalizes (re-triggers miss bob or 100-pt burst). */
  sailKey: number;
  /** Screen mode: 'title' | 'arena' | 'summary'. */
  screen: 'title' | 'arena' | 'summary';
  /** True when dimmed scrim should keep question/summary text ultra legible. */
  showReadabilityScrim: boolean;
  /** True when input timer is urgent (< 7s left) for subtle horizon warning glow. */
  urgent?: boolean;
  /** True when checking suspense beam is running. */
  checking?: boolean;
  /** Callback when the user taps or clicks anywhere during sailing to skip. */
  onSkipSail?: () => void;
}

const STARS = Array.from({ length: 46 }, (_, i) => {
  const x = ((i * 197 + 41) % 98) + 1;
  const y = ((i * 73 + 17) % 52) + 3;
  const r = i % 7 === 0 ? 2.1 : i % 3 === 0 ? 1.5 : 1.0;
  const delay = (i % 9) * 0.42;
  const duration = 2.8 + (i % 5) * 0.7;
  return { id: i, x, y, r, delay, duration };
});

const CLOUDS = [
  { id: 0, left: 6, top: 14, width: 220, height: 54, opacity: 0.24 },
  { id: 1, left: 32, top: 24, width: 280, height: 62, opacity: 0.18 },
  { id: 2, left: 64, top: 12, width: 240, height: 58, opacity: 0.22 },
  { id: 3, left: 86, top: 28, width: 200, height: 48, opacity: 0.16 },
];

const BURST_RAYS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  angle: i * 30,
}));

const BURST_SPARKS = Array.from({ length: 18 }, (_, i) => {
  const rad = ((i * 20 + 7) * Math.PI) / 180;
  const dist = 76 + (i % 4) * 32;
  return {
    id: i,
    tx: Math.cos(rad) * dist,
    ty: Math.sin(rad) * dist * 0.85 - 24,
    size: i % 3 === 0 ? 7 : 4.5,
    color: i % 3 === 0 ? '#FFD60A' : i % 3 === 1 ? '#64D2FF' : '#FFF7CC',
  };
});

const WAKE_DROPLETS = [
  { id: 0, dx: -52, dy: -6, s: 1.0 },
  { id: 1, dx: -78, dy: 2, s: 0.85 },
  { id: 2, dx: -108, dy: -3, s: 0.7 },
  { id: 3, dx: -136, dy: 4, s: 0.55 },
  { id: 4, dx: -64, dy: 6, s: 0.75 },
];

function useViewportSize(): { width: number; height: number } {
  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return size;
}

function LandmarkIllustration({
  landmark,
  reached,
  reducedMotion,
}: {
  landmark: VoyageLandmark;
  reached: boolean;
  reducedMotion: boolean;
}) {
  const glowColor = landmark.kind === 'prime_meridian' ? '#FFD60A' : '#64D2FF';
  const warmWindow = reached ? '#FFD97D' : '#8FB6D9';

  switch (landmark.kind) {
    case 'home_port':
      return (
        <svg
          width="176"
          height="160"
          viewBox="0 0 176 160"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Distant harbor bluff */}
          <path
            d="M4 156 L18 118 Q48 96 86 112 L106 156 Z"
            fill="#19283D"
            fillOpacity="0.9"
          />
          {/* Stone pier & pilings */}
          <rect x="6" y="138" width="158" height="12" rx="2" fill="#2A3446" />
          <rect x="6" y="138" width="158" height="3" fill="#526582" fillOpacity="0.65" />
          {[22, 54, 86, 118, 148].map((x) => (
            <rect key={x} x={x} y="148" width="6" height="16" fill="#182230" />
          ))}
          {/* Harbour boathouse */}
          <rect x="28" y="96" width="54" height="42" fill="#243145" />
          <path d="M22 98 L55 72 L88 98 Z" fill="#1A2436" stroke="#4D6280" strokeWidth="1.2" />
          <rect x="40" y="108" width="11" height="13" rx="1" fill="#FFD97D" fillOpacity="0.88" />
          <rect x="59" y="108" width="11" height="13" rx="1" fill="#FFD97D" fillOpacity="0.72" />
          {/* Timber doorway */}
          <path d="M49 138 V126 Q55 122 61 126 V138 Z" fill="#111926" />
          {/* Mooring bollard */}
          <rect x="130" y="131" width="7" height="8" rx="1" fill="#465874" />
          {/* Harbour lantern post */}
          <line x1="112" y1="138" x2="112" y2="82" stroke="#536885" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M112 85 H128" stroke="#536885" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="128" cy="91" r="16" fill="url(#home-lantern-glow)" opacity="0.65" />
          <rect x="124.5" y="88" width="7" height="9" rx="1.5" fill="#FFE699" />
          <defs>
            <radialGradient id="home-lantern-glow">
              <stop stopColor="#FFD60A" stopOpacity="0.75" />
              <stop offset="1" stopColor="#FFD60A" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      );

    case 'strait':
      return (
        <svg
          width="196"
          height="196"
          viewBox="0 0 196 196"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Left basalt sea-arch */}
          <path
            d="M8 192 L24 96 L46 66 L66 78 L78 192 H58 Q52 132 42 132 Q32 132 28 192 Z"
            fill="#1D2C42"
          />
          <path d="M46 66 L66 78 L58 124 L42 114 Z" fill="#2E4463" fillOpacity="0.55" />
          {/* Right taller basalt monolith */}
          <path
            d="M114 192 L126 62 L148 36 L172 58 L188 192 H164 Q158 126 146 126 Q136 126 132 192 Z"
            fill="#162336"
          />
          <path d="M148 36 L172 58 L166 130 L146 108 Z" fill="#2A405E" fillOpacity="0.5" />
          {/* Twin strait signal beacons */}
          <circle
            cx="48"
            cy="74"
            r="14"
            fill={glowColor}
            fillOpacity={reached ? 0.28 : 0.14}
          />
          <circle cx="48" cy="74" r="3.5" fill={reached ? '#B8F2FF' : '#7AA3C7'} />
          <circle
            cx="148"
            cy="44"
            r="18"
            fill={glowColor}
            fillOpacity={reached ? 0.34 : 0.16}
          />
          <circle cx="148" cy="44" r="4" fill={reached ? '#B8F2FF' : '#7AA3C7'} />
          {/* Translucent mist ribbon in channel */}
          <ellipse cx="98" cy="182" rx="46" ry="8" fill="#8DD8F8" fillOpacity={reached ? 0.16 : 0.08} />
        </svg>
      );

    case 'reef_lighthouse':
      return (
        <svg
          width="196"
          height="226"
          viewBox="0 0 196 226"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Rotating lighthouse beam (transform + opacity only) */}
          <motion.g
            style={{ transformOrigin: '98px 54px' }}
            animate={
              reducedMotion
                ? { rotate: 12, opacity: reached ? 0.55 : 0.25 }
                : { rotate: [-24, 24, -24], opacity: reached ? [0.42, 0.72, 0.42] : [0.16, 0.3, 0.16] }
            }
            transition={{ repeat: Infinity, duration: 5.8, ease: 'easeInOut' }}
          >
            <polygon points="98,54 240,18 240,86" fill="url(#lh-beam-right)" />
            <polygon points="98,54 -44,24 -44,82" fill="url(#lh-beam-left)" />
          </motion.g>
          {/* Layered reef sea stacks */}
          <path d="M18 222 L42 168 L84 156 L138 164 L178 222 Z" fill="#1C2C42" />
          <path d="M36 222 L58 178 L112 172 L156 222 Z" fill="#263B57" fillOpacity="0.82" />
          <path d="M126 196 L154 182 L176 222 Z" fill="#142030" />
          {/* Lighthouse tower */}
          <path d="M84 166 L90 66 H106 L112 166 Z" fill="#D9E2EC" />
          {/* Classic bands */}
          <polygon points="87,114 109,114 110,132 86,132" fill="#2C5282" />
          <polygon points="88.5,82 107.5,82 108.5,96 87.5,96" fill="#2C5282" />
          {/* Gallery & lantern cupola */}
          <rect x="85" y="62" width="26" height="5" rx="1.5" fill="#1D2A3C" />
          <rect x="90" y="47" width="16" height="15" rx="2" fill="#FFE699" fillOpacity={reached ? 0.96 : 0.72} />
          <path d="M86 47 Q98 32 110 47 Z" fill="#1D2A3C" />
          <line x1="98" y1="30" x2="98" y2="39" stroke="#D9E2EC" strokeWidth="1.6" />
          {/* Halo around lantern */}
          <circle cx="98" cy="54" r="24" fill="url(#lh-halo)" opacity={reached ? 0.85 : 0.45} />
          <defs>
            <linearGradient id="lh-beam-right" x1="98" y1="54" x2="240" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE9A3" stopOpacity="0.52" />
              <stop offset="1" stopColor="#FFE9A3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lh-beam-left" x1="98" y1="54" x2="-44" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE9A3" stopOpacity="0.34" />
              <stop offset="1" stopColor="#FFE9A3" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="lh-halo">
              <stop stopColor="#FFE699" stopOpacity="0.8" />
              <stop offset="1" stopColor="#FFE699" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      );

    case 'uncharted_spire':
      return (
        <svg
          width="196"
          height="230"
          viewBox="0 0 196 230"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Jagged twin spire island */}
          <path d="M22 226 L56 124 L78 52 L102 104 L126 82 L166 226 Z" fill="#141F33" />
          <path d="M78 52 L102 104 L92 226 H54 Z" fill="#1F324E" fillOpacity="0.72" />
          {/* Glowing seamark crystals */}
          <path d="M88 158 L98 112 L108 158 L98 168 Z" fill={reached ? '#64D2FF' : '#3C6E91'} fillOpacity="0.85" />
          <path d="M62 178 L69 148 L76 178 Z" fill={reached ? '#A78BFA' : '#4C5C82'} fillOpacity="0.7" />
          <circle cx="98" cy="136" r="28" fill={glowColor} fillOpacity={reached ? 0.24 : 0.1} />
          {/* Floating brass astrolabe buoy */}
          <g transform="translate(152, 186)">
            <circle cx="0" cy="0" r="14" stroke="#EAB308" strokeOpacity="0.75" strokeWidth="1.6" />
            <ellipse cx="0" cy="0" rx="14" ry="5.5" stroke="#64D2FF" strokeOpacity="0.75" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="3" fill={reached ? '#FFE699' : '#94A3B8'} />
            <path d="M-8 16 H8 L12 28 H-12 Z" fill="#233247" />
          </g>
          {/* Distant seabird silhouettes */}
          <path d="M36 74 Q42 68 48 74 Q54 68 60 74" stroke="#DCEBFF" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path d="M122 52 Q126 47 130 52 Q134 47 138 52" stroke="#DCEBFF" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'observatory':
      return (
        <svg
          width="210"
          height="242"
          viewBox="0 0 210 242"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Stepped cliff island */}
          <path d="M16 238 L38 148 Q104 128 172 150 L194 238 Z" fill="#131C2E" />
          <path d="M38 148 Q104 128 172 150 L166 164 Q104 146 44 164 Z" fill="#2B3E5E" />
          {/* Arched bridge piers */}
          <rect x="64" y="138" width="82" height="14" fill="#1D2B42" />
          {/* Main observatory drum */}
          <rect x="70" y="92" width="70" height="48" fill="#1F2D45" stroke="#455D82" strokeWidth="1.2" />
          {/* Glowing arched windows */}
          {[82, 100, 118].map((wx) => (
            <path
              key={wx}
              d={`M${wx} 126 V108 Q${wx + 5} 102 ${wx + 10} 108 V126 Z`}
              fill={warmWindow}
              fillOpacity={reached ? 0.9 : 0.45}
            />
          ))}
          {/* Copper observatory dome */}
          <path d="M66 94 Q105 40 144 94 Z" fill="#2E4C6B" stroke="#78A6CC" strokeWidth="1.3" />
          {/* Telescope slit & brass tube */}
          <line x1="112" y1="68" x2="146" y2="42" stroke="#EAB308" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="147" cy="41" r="3" fill="#FFF3B0" />
          {/* Side beacon tower */}
          <rect x="46" y="106" width="14" height="36" fill="#1B283C" />
          <circle cx="53" cy="100" r="10" fill={glowColor} fillOpacity={reached ? 0.34 : 0.14} />
          <circle cx="53" cy="100" r="3" fill={reached ? '#B8F2FF' : '#7AA3C7'} />
          {/* Faint celestial sighting ring */}
          <circle cx="105" cy="70" r="54" stroke="#64D2FF" strokeOpacity={reached ? 0.22 : 0.08} strokeDasharray="3 7" />
        </svg>
      );

    case 'prime_meridian':
      return (
        <svg
          width="260"
          height="320"
          viewBox="0 0 260 320"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Radiant golden alignment beam piercing the starry night */}
          <rect
            x="104"
            y="-140"
            width="52"
            height="454"
            fill="url(#meridian-beam-grad)"
            opacity={reached ? 0.72 : 0.26}
          />
          {/* Concentric celestial meridian rings */}
          <motion.g
            style={{ transformOrigin: '130px 142px' }}
            animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
          >
            <circle
              cx="130"
              cy="142"
              r="76"
              stroke="#FFD60A"
              strokeOpacity={reached ? 0.6 : 0.28}
              strokeWidth="1.4"
              strokeDasharray="6 8"
            />
          </motion.g>
          <circle
            cx="130"
            cy="142"
            r="56"
            stroke="#64D2FF"
            strokeOpacity={reached ? 0.55 : 0.22}
            strokeWidth="1.2"
          />
          {/* Stepped marble sea-pier */}
          <path d="M22 316 L46 286 H214 L238 316 Z" fill="#1C273D" />
          <rect x="44" y="280" width="172" height="8" rx="2" fill="#3B4F70" />
          {/* Monumental Golden Arch */}
          <path
            d="M66 282 V158 A64 64 0 0 1 194 158 V282 H174 V158 A44 44 0 0 0 86 158 V282 Z"
            fill="url(#meridian-arch-grad)"
            stroke="#FFF2B2"
            strokeOpacity={reached ? 0.85 : 0.4}
            strokeWidth="1.5"
          />
          {/* Compass finial diamond */}
          <path
            d="M130 56 L142 78 L130 100 L118 78 Z"
            fill="#FFD60A"
            stroke="#FFF7CC"
            strokeWidth="1.4"
          />
          <circle cx="130" cy="142" r={reached ? 16 : 9} fill="#FFF2B2" fillOpacity={reached ? 0.92 : 0.4} />
          <defs>
            <linearGradient id="meridian-beam-grad" x1="130" y1="-140" x2="130" y2="314" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFD60A" stopOpacity="0" />
              <stop offset="0.35" stopColor="#64D2FF" stopOpacity="0.28" />
              <stop offset="0.72" stopColor="#FFD60A" stopOpacity="0.48" />
              <stop offset="1" stopColor="#FFF7CC" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="meridian-arch-grad" x1="66" y1="94" x2="194" y2="282" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF3B0" />
              <stop offset="0.45" stopColor="#EAB308" />
              <stop offset="1" stopColor="#92400E" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}

function OdysseyShipSvg({
  isPrimeMeridian,
  sailingForward,
}: {
  isPrimeMeridian: boolean;
  sailingForward: boolean;
}) {
  return (
    <svg
      width="104"
      height="82"
      viewBox="0 0 104 82"
      fill="none"
      aria-hidden="true"
      className="overflow-visible"
    >
      {/* Stern lantern glow */}
      <circle
        cx="22"
        cy="47"
        r="12"
        fill={isPrimeMeridian ? '#FFD60A' : '#FFCD6B'}
        fillOpacity="0.32"
      />
      {/* Main mast & aft spar */}
      <line x1="48" y1="8" x2="48" y2="56" stroke="#E2E8F0" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="30" y1="22" x2="30" y2="56" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

      {/* Billowing pennant */}
      <motion.path
        d="M48 9 L66 13 L48 18 Z"
        fill={isPrimeMeridian ? '#FFD60A' : '#64D2FF'}
        style={{ transformOrigin: '48px 13px' }}
        animate={sailingForward ? { scaleX: [1, 1.24, 0.96, 1.18] } : { scaleX: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: sailingForward ? 0.55 : 2.1, ease: 'easeInOut' }}
      />

      {/* Primary mainsail */}
      <motion.path
        d="M50 14 Q74 28 73 51 H50 Z"
        fill={isPrimeMeridian ? '#FFF8DB' : '#F8FAFC'}
        style={{ transformOrigin: '50px 33px' }}
        animate={sailingForward ? { scaleX: 1.12 } : { scaleX: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Mainsail shade fold */}
      <path d="M50 14 Q62 29 59 51 H50 Z" fill="#C9E2F5" fillOpacity="0.55" />

      {/* Jib / foresail */}
      <motion.path
        d="M53 19 Q82 36 86 52 H73 Q74 34 53 19 Z"
        fill={isPrimeMeridian ? '#FFE066' : '#7DD3FC'}
        fillOpacity="0.9"
        style={{ transformOrigin: '53px 35px' }}
        animate={sailingForward ? { scaleX: 1.1 } : { scaleX: 1 }}
        transition={{ duration: 0.45 }}
      />

      {/* Aft lateen sail */}
      <path d="M32 25 Q43 34 44 51 H32 Z" fill={isPrimeMeridian ? '#FDE68A' : '#93C5FD'} fillOpacity="0.88" />

      {/* Brass bowsprit */}
      <path d="M78 55 L99 45" stroke={isPrimeMeridian ? '#FFD60A' : '#93C5FD'} strokeWidth="2.6" strokeLinecap="round" />

      {/* Caravel hull */}
      <path
        d="M14 51 L24 55 H84 L92 50 L82 67 Q76 72 64 72 H30 Q20 72 15 62 Z"
        fill="#1E2B3E"
        stroke={isPrimeMeridian ? '#FFD60A' : '#CBD5E1'}
        strokeWidth="1.5"
      />
      {/* Hull waterline highlight stripe */}
      <path d="M18 59 H86" stroke={isPrimeMeridian ? '#FFD60A' : '#64D2FF'} strokeWidth="2" strokeOpacity="0.82" />
      {/* Stern cabin warm lantern */}
      <circle cx="22" cy="48" r="2.6" fill="#FFE699" />
      <rect x="19" y="54" width="12" height="5" rx="1" fill="#FFD97D" fillOpacity="0.72" />
    </svg>
  );
}

/** Wide seamless repeating SVG wave band translated only via transform. */
function WaveBand({
  fillTop,
  fillBottom,
  nightFillTop,
  nightFillBottom,
  nightOpacity,
  height,
  amplitude,
  duration,
  direction,
  sailing,
  reducedMotion,
  foamOpacity = 0,
  id,
}: {
  fillTop: string;
  fillBottom: string;
  nightFillTop: string;
  nightFillBottom: string;
  nightOpacity: number;
  height: number;
  amplitude: number;
  duration: number;
  direction: 'left' | 'right';
  sailing: boolean;
  reducedMotion: boolean;
  foamOpacity?: number;
  id: string;
}) {
  const period = 400;
  const totalWidth = 2400;
  const baseY = amplitude + 6;
  const d = useMemo(() => {
    let path = `M 0 ${baseY}`;
    for (let x = 0; x < totalWidth; x += period) {
      path += ` C ${x + period * 0.25} ${baseY - amplitude}, ${x + period * 0.35} ${baseY - amplitude}, ${x + period * 0.5} ${baseY}`;
      path += ` C ${x + period * 0.65} ${baseY + amplitude}, ${x + period * 0.75} ${baseY + amplitude}, ${x + period} ${baseY}`;
    }
    path += ` L ${totalWidth} ${height} L 0 ${height} Z`;
    return path;
  }, [amplitude, baseY, height]);

  const foamD = useMemo(() => {
    let path = `M 0 ${baseY}`;
    for (let x = 0; x < totalWidth; x += period) {
      path += ` C ${x + period * 0.25} ${baseY - amplitude}, ${x + period * 0.35} ${baseY - amplitude}, ${x + period * 0.5} ${baseY}`;
      path += ` C ${x + period * 0.65} ${baseY + amplitude}, ${x + period * 0.75} ${baseY + amplitude}, ${x + period} ${baseY}`;
    }
    return path;
  }, [amplitude, baseY]);

  const effectiveDuration = sailing ? Math.max(2.2, duration * 0.42) : duration;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
      style={{ height }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute bottom-0 left-0 h-full will-change-transform"
        style={{ width: '200%' }}
        animate={
          reducedMotion
            ? { x: '0%' }
            : direction === 'left'
              ? { x: ['0%', '-16.6667%'] }
              : { x: ['-16.6667%', '0%'] }
        }
        transition={{
          repeat: Infinity,
          duration: effectiveDuration,
          ease: 'linear',
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${totalWidth} ${height}`}
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient id={`${id}-day`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor={fillTop} />
              <stop offset="1" stopColor={fillBottom} />
            </linearGradient>
            <linearGradient id={`${id}-night`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor={nightFillTop} />
              <stop offset="1" stopColor={nightFillBottom} />
            </linearGradient>
          </defs>
          <path d={d} fill={`url(#${id}-day)`} />
          <path d={d} fill={`url(#${id}-night)`} opacity={nightOpacity} />
          {foamOpacity > 0 && (
            <path
              d={foamD}
              fill="none"
              stroke="#D8F3FF"
              strokeWidth="2.4"
              strokeOpacity={foamOpacity}
            />
          )}
        </svg>
      </motion.div>
    </div>
  );
}

export const MeridianVoyageScene = memo(function MeridianVoyageScene({
  score,
  sailFromScore,
  lastEarned,
  lastValid,
  isSailing,
  sailKey,
  screen,
  showReadabilityScrim,
  urgent = false,
  checking = false,
  onSkipSail,
}: MeridianVoyageSceneProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { width: vw, height: vh } = useViewportSize();
  const worldScale = getWorldScaleForViewport(vw);

  const clampedScore = clampVoyageScore(score);
  const clampedFrom = clampVoyageScore(sailFromScore);

  // MotionValue tracking the ship's live voyage score (0..700).
  const liveScoreMV = useMotionValue(clampedScore);
  const [displayCount, setDisplayCount] = useState(clampedScore);
  const [deltaCount, setDeltaCount] = useState(lastValid ? lastEarned : 0);

  useEffect(() => {
    const unsub = liveScoreMV.on('change', (v) => {
      setDisplayCount(Math.round(v));
    });
    return unsub;
  }, [liveScoreMV]);

  useEffect(() => {
    if (isSailing) {
      const durationMs = computeSailDurationMs(lastEarned, lastValid, prefersReduced);
      if (lastValid && lastEarned > 0) {
        liveScoreMV.set(clampedFrom);
        setDisplayCount(Math.round(clampedFrom));
        setDeltaCount(0);
        const ctrl = animate(liveScoreMV, clampedScore, {
          duration: Math.max(0.35, (durationMs - 260) / 1000),
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (v) => {
            setDeltaCount(Math.max(0, Math.round(v - clampedFrom)));
          },
        });
        return () => ctrl.stop();
      } else {
        // Miss: stay pinned in place (no horizontal sail!)
        liveScoreMV.set(clampedScore);
        setDisplayCount(Math.round(clampedScore));
        setDeltaCount(0);
        return;
      }
    }

    // Outside sailing phase: glide smoothly (e.g., on reset or after skip)
    const ctrl = animate(liveScoreMV, clampedScore, {
      duration: prefersReduced ? 0.15 : 0.45,
      ease: [0.16, 1, 0.3, 1],
    });
    setDeltaCount(lastValid ? lastEarned : 0);
    return () => ctrl.stop();
  }, [isSailing, sailKey, clampedFrom, clampedScore, lastValid, lastEarned, prefersReduced, liveScoreMV]);

  // All camera/ship/sky transforms derive directly from liveScoreMV (compositor-only!).
  const cameraXMV = useTransform(liveScoreMV, (s) =>
    getCameraTranslateX(scoreToWorldX(s), vw, worldScale),
  );
  const farParallaxXMV = useTransform(cameraXMV, (cx) => cx * 0.18);
  const shipWorldXMV = useTransform(liveScoreMV, (s) => scoreToWorldX(s));
  const chartProgressScaleMV = useTransform(liveScoreMV, (s) => s / MAX_SCORE);

  const skyWeights = useMemo(
    () => getSkyLayerWeights(displayCount / MAX_SCORE),
    [displayCount],
  );
  const waypointInfo = useMemo(() => getVoyageWaypoint(displayCount), [displayCount]);
  const crossedWaypoints = useMemo(
    () => (isSailing && lastValid ? getCrossedWaypoints(clampedFrom, clampedScore) : []),
    [isSailing, lastValid, clampedFrom, clampedScore],
  );

  const wakeIntensity = getWakeIntensity(lastEarned, lastValid);
  const isPerfectBurst = isSailing && lastValid && lastEarned >= 100;
  const isMissBob = isSailing && (!lastValid || lastEarned <= 0);
  const sailingForward = isSailing && lastValid && lastEarned > 0;
  const isPrimeMeridian = clampedScore >= MAX_SCORE;

  // Responsive waterline anchored cleanly below the question card area
  const waterlineBottomPct = vh < 680 ? 25 : vw < 640 ? 28 : 29;
  const waveBaseHeight = Math.max(170, Math.round((vh * waterlineBottomPct) / 100) + 46);

  return (
    <div
      className={`fixed inset-0 overflow-hidden select-none ${
        isSailing ? 'z-[25] cursor-pointer' : 'pointer-events-none z-0'
      }`}
      onClick={isSailing && onSkipSail ? onSkipSail : undefined}
      role={isSailing ? 'button' : undefined}
      tabIndex={isSailing ? 0 : undefined}
      aria-label={
        isSailing
          ? 'Meridian Voyage sailing animation. Tap or click to skip.'
          : undefined
      }
      onKeyDown={
        isSailing && onSkipSail
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSkipSail();
              }
            }
          : undefined
      }
    >
      {/* ==================== LAYER 1: 4-PHASE SKY (OPACITY ONLY) ==================== */}
      {/* Dawn (Base foundation) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #1E2044 0%, #5B3E6B 34%, #B56C7A 62%, #F0B68A 82%, #F7CFA4 100%)',
        }}
      />
      {/* Morning */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500 will-change-[opacity]"
        style={{
          opacity: skyWeights.morning,
          background:
            'linear-gradient(180deg, #0E345E 0%, #236194 34%, #5298C2 64%, #9BC9DF 84%, #C6E3EC 100%)',
        }}
      />
      {/* Dusk / Amber Sunset */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500 will-change-[opacity]"
        style={{
          opacity: skyWeights.dusk,
          background:
            'linear-gradient(180deg, #141237 0%, #42255E 32%, #9B4362 60%, #E07A56 80%, #F4B169 100%)',
        }}
      />
      {/* Starry Night */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500 will-change-[opacity]"
        style={{
          opacity: skyWeights.night,
          background:
            'linear-gradient(180deg, #03060F 0%, #071024 34%, #0E1D3A 66%, #183052 88%, #203C61 100%)',
        }}
      />

      {/* Constellation Stars (3 grouped opacity layers instead of 46 motion nodes) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 60"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[62%] w-full transition-opacity duration-700"
        style={{ opacity: skyWeights.starsOpacity }}
      >
        <g stroke="#B8E3FF" strokeOpacity="0.11" strokeWidth="0.09">
          <line x1={STARS[1].x} y1={STARS[1].y} x2={STARS[8].x} y2={STARS[8].y} />
          <line x1={STARS[8].x} y1={STARS[8].y} x2={STARS[15].x} y2={STARS[15].y} />
          <line x1={STARS[15].x} y1={STARS[15].y} x2={STARS[22].x} y2={STARS[22].y} />
          <line x1={STARS[27].x} y1={STARS[27].y} x2={STARS[34].x} y2={STARS[34].y} />
          <line x1={STARS[34].x} y1={STARS[34].y} x2={STARS[41].x} y2={STARS[41].y} />
        </g>
        {[0, 1, 2].map((groupIdx) => (
          <motion.g
            key={groupIdx}
            animate={prefersReduced ? { opacity: 0.85 } : { opacity: [0.42, 1, 0.42] }}
            transition={{
              repeat: Infinity,
              duration: 3.4 + groupIdx * 1.1,
              delay: groupIdx * 0.9,
              ease: 'easeInOut',
            }}
          >
            {STARS.filter((_, i) => i % 3 === groupIdx).map((s) => (
              <circle key={s.id} cx={s.x} cy={s.y} r={s.r * 0.11} fill="#F0F8FF" />
            ))}
          </motion.g>
        ))}
      </svg>

      {/* Aurora Ribbons over Starry Night / Prime Meridian */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] overflow-hidden transition-opacity duration-700 will-change-[opacity]"
        style={{ opacity: skyWeights.auroraOpacity }}
      >
        <motion.div
          animate={
            prefersReduced
              ? { x: '0%' }
              : { x: ['-8%', '8%', '-8%'] }
          }
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute -inset-x-24 -top-12 h-full will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 52% 65% at 28% 36%, rgba(48,209,88,0.22) 0%, transparent 72%), radial-gradient(ellipse 50% 62% at 56% 32%, rgba(100,210,255,0.34) 0%, transparent 70%), radial-gradient(ellipse 46% 62% at 80% 42%, rgba(255,214,10,0.28) 0%, rgba(191,90,242,0.2) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Sun Disc & Corona (arc transform + opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[28%] overflow-hidden transition-opacity duration-500 will-change-[opacity]"
        style={{ opacity: skyWeights.sunOpacity }}
      >
        <div
          className="absolute will-change-transform"
          style={{
            left: '0%',
            bottom: '0%',
            transform: `translate3d(${skyWeights.sunArcX * vw - 90}px, ${-skyWeights.sunArcY * vh * 0.44 - 16}px, 0)`,
          }}
        >
          <div
            className="h-44 w-44 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,244,204,0.95) 0%, rgba(255,214,122,0.48) 28%, rgba(255,168,94,0.16) 54%, transparent 72%)',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: 'radial-gradient(circle, #FFFBEB 0%, #FFE49E 65%, #FBC16B 100%)',
            }}
          />
        </div>
      </div>

      {/* Crescent Moon (opacity + static transform) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[11%] transition-opacity duration-700 will-change-[opacity]"
        style={{ opacity: skyWeights.moonOpacity }}
      >
        <div
          className="relative h-28 w-28 rounded-full flex items-center justify-center"
          style={{
            background:
              'radial-gradient(circle, rgba(186,230,255,0.28) 0%, rgba(125,211,252,0.08) 52%, transparent 72%)',
          }}
        >
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <path
              d="M35.5 9.5A20 20 0 1 0 46.5 38.5A16 16 0 1 1 35.5 9.5Z"
              fill="#F5F9FF"
            />
          </svg>
        </div>
      </div>

      {/* Atmospheric Clouds (soft silhouettes, transform only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] overflow-hidden transition-opacity duration-500"
        style={{ opacity: Math.max(0.25, 1 - skyWeights.night * 0.72) }}
      >
        {CLOUDS.map((c) => (
          <motion.svg
            key={c.id}
            width={c.width}
            height={c.height}
            viewBox="0 0 220 56"
            fill="none"
            className="absolute will-change-transform"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
              opacity: c.opacity,
            }}
            animate={prefersReduced ? { x: 0 } : { x: [-14, 14, -14] }}
            transition={{ repeat: Infinity, duration: 24 + c.id * 5, ease: 'easeInOut' }}
          >
            <path
              d="M22 48 H198 Q214 48 212 36 Q210 26 194 26 Q188 12 164 14 Q146 0 120 12 Q94 2 74 20 Q50 18 42 30 Q18 30 16 40 Q14 48 22 48 Z"
              fill="#FFF4EC"
            />
          </motion.svg>
        ))}
      </div>

      {/* ==================== LAYER 2: DISTANT HORIZON RIDGES (0.18x PARALLAX) ==================== */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 will-change-transform"
        style={{
          bottom: `${waterlineBottomPct - 2}%`,
          width: 2400,
          height: 150,
          x: farParallaxXMV,
        }}
      >
        <svg width="2400" height="150" viewBox="0 0 2400 150" fill="none" className="block">
          <path
            d="M0 150 L0 108 Q140 62 290 98 Q460 52 630 92 Q820 44 1010 96 Q1190 58 1390 100 Q1580 42 1790 94 Q1980 56 2180 96 Q2300 72 2400 104 L2400 150 Z"
            fill="#474E78"
            fillOpacity="0.48"
          />
          <path
            d="M0 150 L0 108 Q140 62 290 98 Q460 52 630 92 Q820 44 1010 96 Q1190 58 1390 100 Q1580 42 1790 94 Q1980 56 2180 96 Q2300 72 2400 104 L2400 150 Z"
            fill="#0D1930"
            fillOpacity={0.35 + skyWeights.nightShade * 0.52}
          />
          <path
            d="M0 150 L0 124 Q200 84 410 118 Q640 82 880 120 Q1140 86 1400 124 Q1680 82 1940 120 Q2200 88 2400 122 L2400 150 Z"
            fill="#1D2F4D"
            fillOpacity={0.42 + skyWeights.nightShade * 0.42}
          />
        </svg>
      </motion.div>

      {/* ==================== LAYER 3: BACK SWELL WAVE ==================== */}
      <WaveBand
        id="meridian-wave-back"
        fillTop="#2D6A91"
        fillBottom="#103657"
        nightFillTop="#0D2240"
        nightFillBottom="#050D1E"
        nightOpacity={skyWeights.nightShade}
        height={waveBaseHeight}
        amplitude={10}
        duration={16}
        direction="left"
        sailing={sailingForward}
        reducedMotion={prefersReduced}
      />

      {/* Horizon Shimmer Reflection Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 transition-opacity duration-500"
        style={{
          bottom: `${waterlineBottomPct - 6}%`,
          height: 36,
          background:
            skyWeights.nightShade > 0.55
              ? 'radial-gradient(ellipse 38% 100% at 72% 50%, rgba(186,230,255,0.22), transparent 72%)'
              : 'radial-gradient(ellipse 42% 100% at 50% 50%, rgba(255,220,168,0.28), transparent 74%)',
        }}
      />

      {/* ==================== LAYER 4: WORLD-SPACE LANDMARKS + RHUMB LINE + SHIP ==================== */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 will-change-transform"
        style={{
          bottom: `${waterlineBottomPct - 3}%`,
          width: VOYAGE_WORLD_WIDTH,
          height: 380,
          x: cameraXMV,
          scale: worldScale,
          transformOrigin: 'left bottom',
        }}
      >
        {/* Uncharted dashed nautical rhumb line connecting all 6 landmarks */}
        <div
          className="absolute border-t-2 border-dashed border-white/25"
          style={{
            left: VOYAGE_START_X,
            width: VOYAGE_WORLD_SPAN,
            bottom: 44,
          }}
        />
        {/* Illuminated sailed track (pure GPU scaleX transform) */}
        <motion.div
          className="absolute h-[3px] origin-left rounded-full will-change-transform"
          style={{
            left: VOYAGE_START_X,
            width: VOYAGE_WORLD_SPAN,
            bottom: 43,
            scaleX: chartProgressScaleMV,
            background:
              'linear-gradient(90deg, #64D2FF 0%, #0A84FF 38%, #BF5AF2 76%, #FFD60A 100%)',
          }}
        />

        {/* Six World-Space Waypoint Landmarks */}
        {VOYAGE_LANDMARKS.map((lm) => {
          const reached = displayCount >= lm.points;
          return (
            <div
              key={lm.points}
              className="absolute flex flex-col items-center -translate-x-1/2"
              style={{
                left: lm.worldX,
                bottom: 42,
              }}
            >
              <LandmarkIllustration
                landmark={lm}
                reached={reached}
                reducedMotion={prefersReduced}
              />
            </div>
          );
        })}

        {/* Odyssey Ship gliding along waterline */}
        <motion.div
          className="absolute -translate-x-1/2 will-change-transform"
          style={{
            left: 0,
            bottom: 36,
            x: shipWorldXMV,
          }}
        >
          {/* Miss Crimson Ripple Ring */}
          <AnimatePresence>
            {isMissBob && (
              <motion.span
                key={`miss-ring-${sailKey}`}
                initial={{ scale: 0.4, opacity: 0.9 }}
                animate={{ scale: 2.3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.05, ease: 'easeOut' }}
                className="pointer-events-none absolute -bottom-2 left-1/2 -ml-10 h-6 w-20 rounded-full border-2 border-[#FF453A] will-change-transform"
              />
            )}
          </AnimatePresence>

          {/* 100-Point Special Celestial Burst */}
          <AnimatePresence>
            {isPerfectBurst && !prefersReduced && (
              <div
                key={`perfect-burst-${sailKey}`}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.span
                  initial={{ scale: 0.25, opacity: 0.95 }}
                  animate={{ scale: 3.4, opacity: 0 }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-28 w-28 -ml-14 -mt-14 rounded-full border-2 border-[#FFD60A] will-change-transform"
                />
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.85 }}
                  animate={{ scale: 2.8, opacity: 0 }}
                  transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-0 h-28 w-28 -ml-14 -mt-14 rounded-full border border-[#64D2FF] will-change-transform"
                />
                {BURST_RAYS.map((ray) => (
                  <motion.span
                    key={ray.id}
                    initial={{ scaleX: 0.1, opacity: 0.95 }}
                    animate={{ scaleX: 1.35, opacity: 0 }}
                    transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-0 h-[2px] w-28 origin-left will-change-transform"
                    style={{
                      rotate: ray.angle,
                      background: 'linear-gradient(90deg, #FFF7CC 0%, #FFD60A 45%, transparent 100%)',
                    }}
                  />
                ))}
                {BURST_SPARKS.map((sp) => (
                  <motion.span
                    key={sp.id}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 45 }}
                    animate={{ x: sp.tx, y: sp.ty, scale: [0.3, 1.15, 0.2], opacity: [1, 1, 0] }}
                    transition={{ duration: 1.1, delay: (sp.id % 4) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-0 rounded-[1px] will-change-transform"
                    style={{
                      width: sp.size,
                      height: sp.size,
                      marginLeft: -sp.size / 2,
                      marginTop: -sp.size / 2,
                      backgroundColor: sp.color,
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Foamy Wake Ribbons behind the stern (scaleX + opacity only) */}
          <motion.div
            className="pointer-events-none absolute right-[76%] bottom-[7px] flex flex-col items-end gap-[3px] origin-right will-change-transform"
            animate={{
              opacity: sailingForward ? 0.95 : clampedScore > 0 ? 0.45 : 0,
              scaleX: sailingForward ? 0.5 + wakeIntensity * 1.15 : 0.45,
            }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="h-[4px] w-44 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(186,238,255,0.45) 45%, rgba(255,255,255,0.92) 100%)',
              }}
            />
            <div
              className="h-[2.5px] w-32 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(100,210,255,0.4) 55%, rgba(255,255,255,0.75) 100%)',
              }}
            />
          </motion.div>

          {/* Wake Spray Droplets when surging forward */}
          {sailingForward && !prefersReduced && (
            <div className="pointer-events-none absolute right-[80%] bottom-[10px]">
              {WAKE_DROPLETS.map((d) => (
                <motion.span
                  key={`${sailKey}-${d.id}`}
                  initial={{ x: 0, y: 0, opacity: 0.9, scale: d.s }}
                  animate={{ x: d.dx * (0.65 + wakeIntensity * 0.6), y: d.dy, opacity: 0, scale: 0.25 }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.62,
                    delay: d.id * 0.1,
                    ease: 'easeOut',
                  }}
                  className="absolute h-2 w-2 rounded-full bg-white/90 will-change-transform"
                />
              ))}
            </div>
          )}

          {/* Soft keel glow */}
          <div
            className="pointer-events-none absolute -bottom-1 left-1/2 -ml-14 h-5 w-28 rounded-full"
            style={{
              background: isPrimeMeridian
                ? 'radial-gradient(ellipse at center, rgba(255,214,10,0.58) 0%, transparent 72%)'
                : 'radial-gradient(ellipse at center, rgba(100,210,255,0.48) 0%, transparent 72%)',
            }}
          />

          {/* Animated Ship Body (pitch + gentle bob transform only) */}
          <motion.div
            key={isMissBob ? `miss-bob-${sailKey}` : 'ship-sail'}
            animate={
              isMissBob
                ? prefersReduced
                  ? { opacity: [1, 0.72, 1] }
                  : {
                      y: [0, -8, 5, -4, 2, 0],
                      rotate: [0, 6, -6.5, 3.5, -1.5, 0],
                    }
                : sailingForward
                  ? prefersReduced
                    ? { y: 0, rotate: 0 }
                    : { y: [0, -5, -1, -4, 0], rotate: [-4.5, -2, -3.5, -1] }
                  : prefersReduced
                    ? { y: 0, rotate: 0 }
                    : { y: [0, -3.5, 0], rotate: [-1.2, 1.2, -1.2] }
            }
            transition={
              isMissBob
                ? { duration: 1.0, ease: [0.36, 0.07, 0.19, 0.97] }
                : sailingForward
                  ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative will-change-transform"
            style={{ transformOrigin: '50% 78%' }}
          >
            <OdysseyShipSvg
              isPrimeMeridian={isPrimeMeridian}
              sailingForward={sailingForward && !prefersReduced}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ==================== LAYER 5: MID & FOREGROUND PARALLAX WAVES ==================== */}
      <WaveBand
        id="meridian-wave-mid"
        fillTop="#1F5B87"
        fillBottom="#0C2A4A"
        nightFillTop="#0B1F3B"
        nightFillBottom="#040A18"
        nightOpacity={skyWeights.nightShade}
        height={Math.max(132, waveBaseHeight - 40)}
        amplitude={12}
        duration={11.5}
        direction="right"
        sailing={sailingForward}
        reducedMotion={prefersReduced}
        foamOpacity={0.28}
      />

      <WaveBand
        id="meridian-wave-fore"
        fillTop="rgba(22, 69, 108, 0.88)"
        fillBottom="#07192E"
        nightFillTop="rgba(9, 25, 48, 0.92)"
        nightFillBottom="#030711"
        nightOpacity={skyWeights.nightShade}
        height={Math.max(100, waveBaseHeight - 72)}
        amplitude={15}
        duration={8.4}
        direction="left"
        sailing={sailingForward}
        reducedMotion={prefersReduced}
        foamOpacity={0.42}
      />

      {/* World-synced waypoint labels rendered cleanly in front of the ocean foreground waves (hidden on Title screen to prevent overlap with start CTA & caption) */}
      {screen !== 'title' && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 will-change-transform"
          style={{
            bottom: `${Math.max(8, waterlineBottomPct - 16)}%`,
            width: VOYAGE_WORLD_WIDTH,
            height: 52,
            x: cameraXMV,
            scale: worldScale,
            transformOrigin: 'left bottom',
          }}
        >
          {VOYAGE_LANDMARKS.map((lm) => {
            const reached = displayCount >= lm.points;
            return (
              <div
                key={lm.points}
                className="absolute bottom-0 flex flex-col items-center -translate-x-1/2 whitespace-nowrap text-center"
                style={{ left: lm.worldX }}
              >
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums leading-none ${
                    reached
                      ? lm.kind === 'prime_meridian'
                        ? 'text-[#FFD60A]'
                        : 'text-[#8CE0FF]'
                      : 'text-white/65'
                  }`}
                  style={{ textShadow: '0 1px 6px rgba(3,8,20,0.92)' }}
                >
                  {lm.points} pts
                </span>
                <span
                  className={`mt-1 text-[12px] font-semibold leading-tight tracking-[0.01em] ${
                    reached ? 'text-white' : 'text-white/75'
                  }`}
                  style={{ textShadow: '0 2px 8px rgba(3,8,20,0.95)' }}
                >
                  {vw < 640 ? lm.shortName : lm.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ==================== LAYER 6: URGENT / CHECKING / READABILITY SCRIM ==================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 will-change-[opacity]"
        style={{
          opacity: urgent ? 0.36 : 0,
          background:
            'radial-gradient(ellipse at 50% 42%, transparent 32%, rgba(255,69,58,0.45) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 will-change-[opacity]"
        style={{
          opacity: showReadabilityScrim ? (screen === 'title' ? 0.38 : 0.56) : 0,
          background:
            'linear-gradient(180deg, rgba(4,7,18,0.68) 0%, rgba(4,7,18,0.48) 46%, rgba(4,7,18,0.18) 74%, rgba(4,7,18,0.42) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#02040A] transition-opacity duration-200 will-change-[opacity]"
        style={{ opacity: checking ? 0.34 : 0 }}
      />

      {/* ==================== SAILING PHASE FLOATING COUNTING SCORE HUD ==================== */}
      <AnimatePresence>
        {isSailing && (
          <motion.div
            key={`sail-hud-${sailKey}`}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-[14%] sm:top-[16%] flex flex-col items-center text-center px-4"
          >
            <div
              className={`font-display text-5xl sm:text-7xl font-black leading-none tracking-[-0.03em] tabular-nums ${
                !lastValid || lastEarned <= 0
                  ? 'text-[#FF9E98]'
                  : lastEarned >= 100
                    ? 'text-[#FFE680]'
                    : 'text-white'
              }`}
              style={{ textShadow: '0 4px 28px rgba(3,8,20,0.72)' }}
            >
              {lastValid && lastEarned > 0 ? `+${deltaCount}` : '+0'}
              <span className="text-xl sm:text-2xl font-bold text-white/70 ml-2">pts</span>
            </div>

            <div
              className="mt-2 font-mono text-[13px] sm:text-[15px] font-bold tracking-[0.04em] text-white/90 tabular-nums"
              style={{ textShadow: '0 2px 12px rgba(3,8,20,0.85)' }}
            >
              {displayCount} / {MAX_SCORE} pts · {waypointInfo.current.name} · {skyWeights.phaseLabel}
            </div>

            {lastValid && lastEarned >= 100 && (
              <div
                className="mt-2 font-mono text-[12px] font-bold tracking-[0.12em] uppercase text-[#FFD60A]"
                style={{ textShadow: '0 2px 16px rgba(3,8,20,0.9)' }}
              >
                Prime Meridian Surge
              </div>
            )}

            {isMissBob && (
              <div
                className="mt-2 text-[13px] font-semibold text-[#FFC2BE]"
                style={{ textShadow: '0 2px 12px rgba(3,8,20,0.9)' }}
              >
                Held course — no distance sailed
              </div>
            )}

            {crossedWaypoints.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="mt-2 text-[13.5px] font-bold text-[#9EE8FF]"
                style={{ textShadow: '0 2px 14px rgba(3,8,20,0.9)' }}
              >
                Reached {crossedWaypoints[crossedWaypoints.length - 1].name}
              </motion.div>
            )}

            <div
              className="mt-4 text-[11.5px] font-medium tracking-[0.04em] text-white/65"
              style={{ textShadow: '0 1px 8px rgba(3,8,20,0.85)' }}
            >
              Tap anywhere to skip
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
