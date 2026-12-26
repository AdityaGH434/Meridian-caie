import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion, useSpring, useTransform } from 'framer-motion';
import { Compass } from 'lucide-react';
import {
  MAX_SCORE,
  ODYSSEY_WAYPOINTS,
  getVoyageWaypoint,
} from '../../utils/cambrillionLogic';

interface MeridianVoyageTrackProps {
  score: number;
  pulseKey: number;
  compact?: boolean;
}

const ARC_START_X = 48;
const ARC_END_X = 752;
const ARC_CTRL_X = 400;
const ARC_BASE_Y = 62;
const ARC_CTRL_Y = 18;
const ARC_VIEWBOX_HEIGHT = 82;

const ARC_PATH_D = `M ${ARC_START_X} ${ARC_BASE_Y} Q ${ARC_CTRL_X} ${ARC_CTRL_Y} ${ARC_END_X} ${ARC_BASE_Y}`;

function pointOnArc(t: number): { x: number; y: number; angleDeg: number } {
  const u = 1 - t;
  const x = u * u * ARC_START_X + 2 * u * t * ARC_CTRL_X + t * t * ARC_END_X;
  const y = u * u * ARC_BASE_Y + 2 * u * t * ARC_CTRL_Y + t * t * ARC_BASE_Y;
  const dx = ARC_END_X - ARC_START_X;
  const dy = 2 * u * (ARC_CTRL_Y - ARC_BASE_Y) + 2 * t * (ARC_BASE_Y - ARC_CTRL_Y);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angleDeg };
}

const WAKE_STARS = [
  { id: 0, left: '12%', top: '26%', delay: 0.1 },
  { id: 1, left: '29%', top: '16%', delay: 0.9 },
  { id: 2, left: '52%', top: '12%', delay: 1.7 },
  { id: 3, left: '73%', top: '19%', delay: 0.4 },
  { id: 4, left: '89%', top: '31%', delay: 1.3 },
];

export function MeridianVoyageTrack({
  score,
  pulseKey,
  compact = false,
}: MeridianVoyageTrackProps) {
  const clampedScore = Math.max(0, Math.min(MAX_SCORE, Math.round(score)));
  const targetRatio = clampedScore / MAX_SCORE;
  const { current, isPrimeMeridian } = useMemo(
    () => getVoyageWaypoint(clampedScore),
    [clampedScore]
  );

  const springRatio = useSpring(targetRatio, {
    stiffness: 95,
    damping: 18,
    mass: 0.85,
  });

  useEffect(() => {
    springRatio.set(targetRatio);
  }, [targetRatio, springRatio]);

  const shipLeftPct = useTransform(springRatio, (t) => `${(pointOnArc(t).x / 800) * 100}%`);
  const shipTopPct = useTransform(
    springRatio,
    (t) => `${(pointOnArc(t).y / ARC_VIEWBOX_HEIGHT) * 100}%`,
  );
  const shipRotate = useTransform(springRatio, (t) => pointOnArc(t).angleDeg);
  const wakeOpacity = useTransform(springRatio, (t) => (t <= 0.005 ? 0 : 1));

  const endNode = pointOnArc(1);

  return (
    <div
      aria-label={`Meridian navigation track: ${clampedScore} of ${MAX_SCORE} points, ${current.name}`}
      className={`relative rounded-[18px] border overflow-hidden transition-colors duration-500 ${
        isPrimeMeridian
          ? 'bg-gradient-to-b from-[#1A160B]/95 via-[#0F131E]/95 to-[#0B0B0F] border-[#FFD60A]/45 shadow-[0_0_40px_rgba(255,214,10,0.2)]'
          : 'bg-white/[0.04] border-white/[0.1]'
      } ${compact ? 'px-3 py-2 sm:px-4 sm:py-2.5' : 'px-3.5 py-2.5 sm:px-4 sm:py-3'}`}
    >
      {/* Subtle celestial starfield dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {WAKE_STARS.map((s) => (
          <motion.span
            key={s.id}
            animate={{ opacity: [0.18, 0.72, 0.18] }}
            transition={{
              repeat: Infinity,
              duration: 3.4,
              delay: s.delay,
              ease: 'easeInOut',
            }}
            style={{ left: s.left, top: s.top }}
            className="absolute h-1 w-1 rounded-full bg-[#64D2FF]/80"
          />
        ))}
      </div>

      {/* Aurora Borealis Burst when reaching 700 pts — The Prime Meridian */}
      <AnimatePresence>
        {isPrimeMeridian && (
          <motion.div
            key="prime-meridian-aurora"
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0.6 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.div
              animate={{ x: ['-12%', '12%', '-12%'], opacity: [0.55, 0.9, 0.55] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
              className="absolute -inset-x-16 -top-10 h-32 will-change-transform"
              style={{
                transform: 'translateZ(0)',
                background:
                  'radial-gradient(ellipse 65% 80% at 22% 55%, rgba(48,209,88,0.22) 0%, transparent 72%), radial-gradient(ellipse 60% 80% at 48% 55%, rgba(100,210,255,0.38) 0%, transparent 72%), radial-gradient(ellipse 65% 80% at 78% 55%, rgba(255,214,10,0.42) 0%, rgba(191,90,242,0.24) 45%, transparent 74%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-white/65 min-w-0">
          <Compass
            className={`h-3.5 w-3.5 shrink-0 ${
              isPrimeMeridian ? 'text-[#FFD60A] animate-spin' : 'text-[#64D2FF]'
            }`}
            style={isPrimeMeridian ? { animationDuration: '9s' } : undefined}
          />
          <span className="truncate">
            {isPrimeMeridian ? 'Prime Meridian Aligned' : 'Meridian Voyage'}
          </span>
        </div>

        <motion.div
          key={`${current.name}-${pulseKey}`}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={`font-mono text-[11px] sm:text-[11.5px] font-semibold tabular-nums whitespace-nowrap shrink-0 ${
            isPrimeMeridian ? 'text-[#FFD60A]' : 'text-[#64D2FF]'
          }`}
        >
          <span className="text-white">{clampedScore}</span>
          <span className="text-white/45"> / {MAX_SCORE} pts</span>
          <span className="text-white/35 mx-1.5" aria-hidden="true">•</span>
          <span>{current.name}</span>
        </motion.div>
      </div>

      {/* Curved Glowing Meridian Arc + Gliding Odyssey Ship */}
      <div
        className={`relative w-full ${
          compact ? 'h-[48px] sm:h-[52px] xl:h-[58px]' : 'h-[54px] sm:h-[62px]'
        }`}
      >
        <svg
          viewBox={`0 0 800 ${ARC_VIEWBOX_HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="meridian-wake-grad"
              x1="48"
              y1={ARC_BASE_Y}
              x2="752"
              y2={ARC_BASE_Y}
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#64D2FF" />
              <stop offset="0.45" stopColor="#0A84FF" />
              <stop offset="0.78" stopColor="#BF5AF2" />
              <stop offset="1" stopColor="#FFD60A" />
            </linearGradient>
          </defs>

          {/* Subtle meridian coordinate grid ticks */}
          {[0.25, 0.5, 0.75].map((tick) => {
            const p = pointOnArc(tick);
            return (
              <line
                key={tick}
                x1={p.x}
                y1={p.y - 9}
                x2={p.x}
                y2={p.y + 9}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            );
          })}

          {/* Uncharted dashed meridian track */}
          <path
            d={ARC_PATH_D}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />

          {/* Luminous GPU-friendly wake bloom behind ship (no SVG feGaussianBlur) */}
          <motion.path
            d={ARC_PATH_D}
            fill="none"
            stroke="url(#meridian-wake-grad)"
            strokeWidth="12"
            strokeLinecap="round"
            style={{
              pathLength: springRatio,
              opacity: wakeOpacity,
            }}
            strokeOpacity="0.16"
          />
          <motion.path
            d={ARC_PATH_D}
            fill="none"
            stroke="url(#meridian-wake-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            style={{
              pathLength: springRatio,
              opacity: wakeOpacity,
            }}
            strokeOpacity="0.32"
          />

          {/* Crisp illuminated meridian wake trail */}
          <motion.path
            d={ARC_PATH_D}
            fill="none"
            stroke="url(#meridian-wake-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              pathLength: springRatio,
              opacity: wakeOpacity,
            }}
          />

          {/* 6 Charted Waypoint Nodes */}
          {ODYSSEY_WAYPOINTS.map((wp, idx) => {
            const t = wp.points / MAX_SCORE;
            const pt = pointOnArc(t);
            const reached = clampedScore >= wp.points;
            const isTerminal = idx === ODYSSEY_WAYPOINTS.length - 1;
            return (
              <g key={wp.points}>
                {reached && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isTerminal ? 9 : 7}
                    fill={isTerminal ? 'rgba(255,214,10,0.28)' : 'rgba(100,210,255,0.22)'}
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isTerminal ? 4.8 : 3.8}
                  fill={
                    reached
                      ? isTerminal
                        ? '#FFD60A'
                        : '#64D2FF'
                      : '#1C1C22'
                  }
                  stroke={
                    reached
                      ? isTerminal
                        ? '#FFF3B0'
                        : '#FFFFFF'
                      : 'rgba(255,255,255,0.38)'
                  }
                  strokeWidth={reached ? '1.6' : '1.4'}
                />
              </g>
            );
          })}

          {/* Golden Compass Alignment Reticle at 700 pts */}
          {isPrimeMeridian && (
            <motion.g
              initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              style={{ transformOrigin: `${endNode.x}px ${endNode.y}px` }}
            >
              <circle
                cx={endNode.x}
                cy={endNode.y}
                r="16"
                fill="none"
                stroke="#FFD60A"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                strokeOpacity="0.85"
              />
              <circle
                cx={endNode.x}
                cy={endNode.y}
                r="23"
                fill="none"
                stroke="#FFD60A"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
              {[0, 90, 180, 270].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = endNode.x + Math.cos(rad) * 10;
                const y1 = endNode.y + Math.sin(rad) * 10;
                const x2 = endNode.x + Math.cos(rad) * 25;
                const y2 = endNode.y + Math.sin(rad) * 25;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#FFD60A"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                );
              })}
            </motion.g>
          )}
        </svg>

        {/* Illuminated Odyssey Ship gliding with spring physics + surge rings */}
        <motion.div
          style={{
            left: shipLeftPct,
            top: shipTopPct,
            rotate: shipRotate,
          }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-[88%] z-20 flex items-center justify-center will-change-transform"
        >
          {/* Wake surge rings on every valid score */}
          {pulseKey > 0 && (
            <>
              <motion.span
                key={`wake-a-${pulseKey}`}
                initial={{ scale: 0.7, opacity: 0.9 }}
                animate={{ scale: 3.1, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`absolute bottom-0 h-5 w-5 rounded-full border-2 will-change-transform ${
                  isPrimeMeridian ? 'border-[#FFD60A]' : 'border-[#64D2FF]'
                }`}
              />
              <motion.span
                key={`wake-b-${pulseKey}`}
                initial={{ scale: 0.6, opacity: 0.65 }}
                animate={{ scale: 4.1, opacity: 0 }}
                transition={{ duration: 1.0, delay: 0.08, ease: 'easeOut' }}
                className="absolute bottom-0 h-5 w-5 rounded-full border border-[#BF5AF2] will-change-transform"
              />
            </>
          )}

          {/* Soft pre-faded radial aura beneath the ship (zero blur overhead) */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 h-6 w-14 rounded-full pointer-events-none"
            style={{
              background: isPrimeMeridian
                ? 'radial-gradient(ellipse at center, rgba(255,214,10,0.62) 0%, rgba(255,214,10,0.22) 45%, transparent 72%)'
                : 'radial-gradient(ellipse at center, rgba(100,210,255,0.58) 0%, rgba(100,210,255,0.18) 45%, transparent 72%)',
            }}
          />

          <motion.svg
            key={`ship-bob-${pulseKey}`}
            initial={pulseKey > 0 ? { scale: 1 } : false}
            animate={pulseKey > 0 ? { scale: [1, 1.22, 1], y: [0, -3, 0] } : { scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            viewBox="0 0 36 28"
            fill="none"
            className={`relative h-[22px] w-[28px] sm:h-[26px] sm:w-[34px] drop-shadow-[0_0_10px_rgba(100,210,255,0.8)] ${
              isPrimeMeridian ? 'text-[#FFF6CC]' : 'text-white'
            }`}
            aria-hidden="true"
          >
            {/* Primary sail */}
            <path
              d="M17.5 3.2C22.8 7 25.6 12.1 26 18.2H17.5V3.2Z"
              fill="currentColor"
            />
            {/* Aft sail */}
            <path
              d="M15.8 7.4C12.2 10.4 10.2 13.8 10 18.2H15.8V7.4Z"
              fill={isPrimeMeridian ? '#FFD60A' : '#64D2FF'}
              fillOpacity="0.88"
            />
            {/* Mast & pennant */}
            <path
              d="M16.7 2V19.6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16.7 2.2L21.6 4L16.7 5.5V2.2Z"
              fill={isPrimeMeridian ? '#FFD60A' : '#64D2FF'}
            />
            {/* Hull */}
            <path
              d="M4.6 19.6H31.4C29.5 23.3 26.2 25 22 25H13C8.7 25 6.1 23.1 4.6 19.6Z"
              fill="currentColor"
            />
            {/* Glowing bowsprit */}
            <path
              d="M28.6 19.6L33.2 17.6L30.8 21.3"
              stroke={isPrimeMeridian ? '#FFD60A' : '#64D2FF'}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </div>

      {/* Charted Waypoint Labels (normal flow below arc so glows never overlap text) */}
      <div className="relative z-10 mt-1 px-[2%] sm:px-[3%] grid grid-cols-6 gap-1 text-[9.5px] sm:text-[10px] leading-tight pointer-events-none select-none">
        {ODYSSEY_WAYPOINTS.map((wp, idx) => {
          const reached = clampedScore >= wp.points;
          const isActive = current.points === wp.points;
          const alignClass =
            idx === 0
              ? 'text-left'
              : idx === ODYSSEY_WAYPOINTS.length - 1
                ? 'text-right'
                : 'text-center';
          return (
            <div key={wp.points} className={`${alignClass} min-w-0`}>
              <div
                className={`font-mono font-bold tabular-nums ${
                  reached
                    ? wp.points === MAX_SCORE
                      ? 'text-[#FFD60A]'
                      : 'text-[#64D2FF]'
                    : 'text-white/35'
                }`}
              >
                {wp.points}
              </div>
              <div
                className={`truncate font-medium ${
                  isActive
                    ? 'text-white'
                    : reached
                      ? 'text-white/75'
                      : 'text-white/35'
                }`}
              >
                <span className="hidden md:inline">{wp.name}</span>
                <span className="hidden sm:inline md:hidden">{wp.shortName}</span>
                <span className="sm:hidden">{wp.points === MAX_SCORE ? 'Prime' : wp.shortName}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
